#!/usr/bin/env python3
"""Download approved club images and update the matching TEAMS entry."""
from __future__ import annotations

import json
import os
import re
import sys
from pathlib import Path
from urllib.error import HTTPError, URLError
from urllib.parse import urlparse
from urllib.request import HTTPRedirectHandler, Request, build_opener

ROOT = Path(__file__).resolve().parents[1]
TEAMS_FILE = ROOT / "src/data/teams.ts"
REQUEST_DIR = ROOT / "assets-import/requests"
MAX_BYTES = 12 * 1024 * 1024
ALLOWED_HOSTS = {"sortitoutsi.b-cdn.net", "sortitoutsidospaces.b-cdn.net", "upload.wikimedia.org", "www.europlan-online.de", "www.zerozero.pt"}


def validate_url(url: str) -> None:
    parsed = urlparse(url)
    if parsed.scheme != "https" or parsed.hostname not in ALLOWED_HOSTS:
        raise ValueError(f"URL not allowed (HTTPS approved image hosts only): {url}")
    if parsed.username or parsed.password or parsed.port not in (None, 443):
        raise ValueError(f"URL contains unsupported authority fields: {url}")


class SafeRedirectHandler(HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        validate_url(newurl)
        return super().redirect_request(req, fp, code, msg, headers, newurl)


def download_image(url: str) -> tuple[bytes, str]:
    validate_url(url)
    request = Request(url, headers={"User-Agent": "MiniElifoot-ClubAssetImporter/1.0"})
    opener = build_opener(SafeRedirectHandler())
    with opener.open(request, timeout=45) as response:
        validate_url(response.geturl())
        content_type = response.headers.get_content_type()
        data = response.read(MAX_BYTES + 1)
    if not data:
        raise ValueError(f"Empty image response: {url}")
    if data.lstrip().startswith((b"<!DOCTYPE", b"<html", b"<HTML")):
        raise ValueError(f"CDN returned HTML instead of an image (HTTP 200, content-type={content_type}): {url}")
    if len(data) > MAX_BYTES:
        raise ValueError(f"Image exceeds {MAX_BYTES // (1024 * 1024)} MB: {url}")

    if data.startswith(bytes.fromhex("89504e470d0a1a0a")):
        extension = "png"
    elif data.startswith(bytes.fromhex("ffd8ff")):
        extension = "jpg"
    elif data.startswith(b"RIFF") and data[8:12] == b"WEBP":
        extension = "webp"
    else:
        raise ValueError(f"Downloaded content is not a supported PNG/JPEG/WebP image: {url}")
    return data, extension


def load_requests() -> list[dict]:
    team_id = os.environ.get("INPUT_TEAM_ID", "").strip()
    if team_id:
        return [{
            "team_id": team_id,
            "badge_url": os.environ.get("INPUT_BADGE_URL", "").strip(),
            "stadium_url": os.environ.get("INPUT_STADIUM_URL", "").strip(),
            "stadium_filename": os.environ.get("INPUT_STADIUM_FILENAME", "").strip(),
        }]

    requests = []
    for path in sorted(REQUEST_DIR.glob("*.json")):
        with path.open(encoding="utf-8") as handle:
            payload = json.load(handle)
        # A request file may contain one club object or a batch of club objects.
        items = payload if isinstance(payload, list) else [payload]
        if not items:
            raise RuntimeError(f"Empty import request: {path}")
        for item in items:
            if not isinstance(item, dict):
                raise ValueError(f"Every import request in {path} must be an object.")
            item["_request_path"] = path
            requests.append(item)
    if not requests:
        raise RuntimeError("No import request found.")
    return requests


def update_team(team_id: int, badge_path: str | None, stadium_path: str | None) -> None:
    """Update only the matching team object, preserving the rest of the TypeScript file."""
    source = TEAMS_FILE.read_text(encoding="utf-8")
    marker = "export const TEAMS: TeamSeed[] = "
    marker_at = source.index(marker)
    array_start = source.index("[", source.index("=", marker_at))
    array_end = source.rfind("];")
    if array_end <= array_start:
        raise RuntimeError("Could not locate the TEAMS array.")

    # Locate top-level team object boundaries by tracking braces while
    # ignoring braces inside quoted strings and comments.
    objects = []
    depth = 0
    quote = None
    escaped = False
    line_comment = False
    block_comment = False
    obj_start = None
    i = array_start + 1
    while i < array_end:
        ch = source[i]
        nxt = source[i + 1] if i + 1 < array_end else ""
        if line_comment:
            if ch == "\n":
                line_comment = False
        elif block_comment:
            if ch == "*" and nxt == "/":
                block_comment = False
                i += 1
        elif quote:
            if escaped:
                escaped = False
            elif ch == "\\":
                escaped = True
            elif ch == quote:
                quote = None
        elif ch == "/" and nxt == "/":
            line_comment = True
            i += 1
        elif ch == "/" and nxt == "*":
            block_comment = True
            i += 1
        elif ch in ("'", '"', "\`"):
            quote = ch
        elif ch == "{":
            if depth == 0:
                obj_start = i
            depth += 1
        elif ch == "}":
            depth -= 1
            if depth == 0 and obj_start is not None:
                objects.append((obj_start, i + 1))
                obj_start = None
        i += 1

    matches = []
    for left, right in objects:
        obj = source[left:right]
        id_match = re.search(r'(?m)^\s*["\']?id["\']?\s*:\s*(\d+)\s*,?', obj)
        if id_match and int(id_match.group(1)) == team_id:
            matches.append((left, right))
    if len(matches) != 1:
        raise RuntimeError(f"Expected exactly one team object with ID {team_id}; found {len(matches)}.")

    left, right = matches[0]
    obj = source[left:right]

    def set_field(text: str, field: str, value: str) -> str:
        # Existing values may use either quote style; insert the field if absent.
        pattern = re.compile(
            r'(?m)^(\s*["\']?' + re.escape(field) + r'["\']?\s*:\s*)'
            r'(["\'])(?:\\.|[^\\])*?\2\s*,?'
        )
        updated, count = pattern.subn(
            lambda m: m.group(1) + json.dumps(value, ensure_ascii=False) + ",",
            text,
            count=1,
        )
        if count:
            return updated

        # Older team records may not yet define stadiumImage. Add it directly
        # after badge, preserving the rest of the object verbatim.
        if field == "stadiumImage":
            badge_line = re.compile(r'(?m)^(\s*["\']?badge["\']?\s*:\s*["\'](?:\\.|[^\\])*?["\']\s*,?)\s*$')
            updated, count = badge_line.subn(
                lambda m: m.group(1) + "\n" + re.match(r"\s*", m.group(1)).group(0)
                + '"stadiumImage": ' + json.dumps(value, ensure_ascii=False) + ",",
                text,
                count=1,
            )
            if count:
                return updated
        raise RuntimeError(f"Could not update or insert field '{field}' for team {team_id}.")


    new_obj = set_field(obj, "badge", badge_path) if badge_path else obj
    if stadium_path:
        new_obj = set_field(new_obj, "stadiumImage", stadium_path)
    TEAMS_FILE.write_text(source[:left] + new_obj + source[right:], encoding="utf-8")


def process(item: dict) -> None:
    team_id = int(item["team_id"])
    if team_id <= 0:
        raise ValueError("team_id must be a positive integer.")
    badge_url = str(item["badge_url"]).strip()
    stadium_url = str(item.get("stadium_url", "")).strip()
    stadium_stem = str(item.get("stadium_filename", "")).strip().lower()
    if bool(stadium_url) != bool(stadium_stem):
        raise ValueError("stadium_url and stadium_filename must either both be provided or both be empty.")
    if stadium_stem and not re.fullmatch(r"[a-z0-9]+(?:-[a-z0-9]+)*", stadium_stem):
        raise ValueError("stadium_filename must be a lowercase hyphenated filename stem.")

    badge_data = badge_ext = None
    if badge_url:
        badge_data, badge_ext = download_image(badge_url)
    stadium_data = None
    stadium_ext = None
    if stadium_url:
        stadium_data, stadium_ext = download_image(stadium_url)

    badge_rel = f"/assets/badges/club_{team_id}.{badge_ext}" if badge_data and badge_ext else None
    stadium_rel = f"/assets/stadiums/{stadium_stem}.{stadium_ext}" if stadium_data and stadium_ext else None
    if badge_rel and badge_data:
        badge_file = ROOT / "public" / badge_rel.lstrip("/")
        badge_file.parent.mkdir(parents=True, exist_ok=True)
        badge_file.write_bytes(badge_data)
    if stadium_rel and stadium_data:
        stadium_file = ROOT / "public" / stadium_rel.lstrip("/")
        stadium_file.parent.mkdir(parents=True, exist_ok=True)
        stadium_file.write_bytes(stadium_data)

    update_team(team_id, badge_rel, stadium_rel)
    # Queued request files are removed by main() only after the entire
    # batch succeeds, so a failed item never discards unprocessed requests.
    if not item.get("_request_path"):
        # A manual dispatch for this club also clears any queued request files.
        for queued in REQUEST_DIR.glob("*.json"):
            try:
                payload = json.loads(queued.read_text(encoding="utf-8"))
                queued_items = payload if isinstance(payload, list) else [payload]
                if any(int(entry.get("team_id", -1)) == team_id for entry in queued_items if isinstance(entry, dict)):
                    queued.unlink(missing_ok=True)
            except (ValueError, OSError, json.JSONDecodeError):
                continue

    if stadium_rel and stadium_data:
        badge_note = f"{badge_rel} ({len(badge_data)} bytes)" if badge_rel else "existing badge preserved"
        print(f"Imported team {team_id}: {badge_note}, {stadium_rel} ({len(stadium_data)} bytes)")
    else:
        badge_note = f"{badge_rel} ({len(badge_data)} bytes)" if badge_rel else "existing badge preserved"
        print(f"Imported team {team_id}: {badge_note}; no stadium image in source.")


def main() -> int:
    try:
        requests = load_requests()
        for item in requests:
            process(item)
        # Delete each queued file only after every item in the batch succeeded.
        queued_paths = {Path(item["_request_path"]) for item in requests if item.get("_request_path")}
        for path in queued_paths:
            path.unlink(missing_ok=True)
    except (KeyError, ValueError, OSError, URLError, HTTPError, RuntimeError) as error:
        print(f"Asset import failed: {error}", file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
