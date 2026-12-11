/**
 * BASE DE DADOS DE CLUBES
 * Fonte: `data/teams.ts` (embutida). Se o utilizador editar ou importar
 * clubes no Editor, a versão editada fica guardada no navegador e passa a
 * ser a base usada pelo jogo.
 */
import { POSITIONS, type Position } from "@/game/types";
import type { PlayerSeed, TeamSeed } from "./schema";
import { TEAMS } from "./teams";

const KEY = "elifoot-db-v1";
type RawRec = { [K in "id" | "name" | "country" | "stadium" | "city" | "stadiumImage" | "rating" | "badge" | "primaryColor" | "secondaryColor" | "players" | "position" | "nationality" | "capacity" | "founded"]?: unknown };

const deepClone = <T,>(v: T): T => JSON.parse(JSON.stringify(v)) as T;

const CLUBS_403_406_MIGRATION_KEY = "elifoot-db-migration-clubs-403-406-v1";
const CLUBS_413_416_MIGRATION_KEY = "elifoot-db-migration-clubs-413-416-v1";

/** Acrescenta apenas os IDs de uma migração de catálogo ainda não presentes. */
export function mergeMissingDefaultTeams(
  parsed: TeamSeed[],
  defaults: TeamSeed[],
  ids: number[],
): TeamSeed[] {
  const merged = parsed.map((team) => ({ ...team }));
  const existingIds = new Set(merged.map((team) => team.id));
  const defaultsById = new Map(defaults.map((team) => [team.id, team]));

  for (const id of ids) {
    const source = defaultsById.get(id);
    if (source && !existingIds.has(id)) {
      merged.push(deepClone(source));
      existingIds.add(id);
    }
  }

  return merged;
}

export function defaultDatabase(): TeamSeed[] {
  return deepClone(TEAMS);
}

export function loadDatabase(): TeamSeed[] {
  if (typeof window === "undefined") return defaultDatabase();
  // O acesso ao armazenamento pode falhar em sessões privadas ou quando o
  // navegador bloqueia storage. Nesse caso, iniciar com a base embutida é
  // preferível a deixar a aplicação cair ao entrar no jogo.
  let raw: string | null;
  try {
    raw = window.localStorage.getItem(KEY);
  } catch {
    return defaultDatabase();
  }
  if (!raw) return defaultDatabase();
  try {
    const parsed = parseDatabase(raw);
    if (!parsed.length) return defaultDatabase();

    // Migração transparente de bases guardadas antes de existirem os campos
    // de estádio. Só preenche propriedades que não existiam; não sobrescreve
    // uma edição feita pelo utilizador no Editor.
    const defaults = defaultDatabase();
    const defaultsById = new Map(defaults.map((team) => [team.id, team]));
    const migratedTeams = parsed.map((team) => {
      const source = defaultsById.get(team.id);
      if (!source) return team;
      const migrated = { ...team };
      if (!Object.prototype.hasOwnProperty.call(team, "stadium") && source.stadium) {
        migrated.stadium = source.stadium;
      }
      if (!Object.prototype.hasOwnProperty.call(team, "city") && source.city) {
        migrated.city = source.city;
      }
      if (!Object.prototype.hasOwnProperty.call(team, "stadiumImage") && source.stadiumImage) {
        migrated.stadiumImage = source.stadiumImage;
      }

      // Atualiza cores antigas da base guardada apenas quando ainda correspondem
      // aos valores predefinidos anteriores; preserva cores personalizadas no Editor.
      const legacyColors: Record<number, [string, string, string, string]> = {
        359: ["#F36C21", "#111111", "#F36C21", "#FFFFFF"],
        374: ["#F58220", "#111111", "#F68300", "#0031A4"],
        375: ["#D71920", "#FFFFFF", "#000000", "#FFFFFF"],
        345: ["#0041BD", "#A50044", "#0041BD", "#FFC531"],
        346: ["#FFFFFF", "#FEBE10", "#FFFFFF", "#204139"],
        347: ["#00843D", "#D71920", "#00843D", "#FFFFFF"],
        350: ["#00529B", "#FFFFFF", "#FFFFFF", "#D71920"],
        351: ["#E30613", "#FFFFFF", "#F6EEEE", "#AC2962"],
        352: ["#E30613", "#F7C600", "#F6B400", "#080808"],
        356: ["#0054A6", "#FFFFFF", "#002062", "#FFFFFF"],
        358: ["#002D62", "#F58220", "#F58220", "#002D62"],
        362: ["#FFFFFF", "#D71920", "#D71920", "#FFFFFF"],
        364: ["#00529B", "#FFFFFF", "#FFFFFF", "#00529B"],
        366: ["#0057B8", "#FFFFFF", "#0057B8", "#D5D5DE"],
        369: ["#F4D21F", "#004B87", "#F4D21F", "#293131"],
        371: ["#00529B", "#D71920", "#204162", "#FFFFFF"],
      };
      const legacy = legacyColors[team.id];
      if (
        legacy &&
        team.primaryColor.toUpperCase() === legacy[0] &&
        team.secondaryColor.toUpperCase() === legacy[1]
      ) {
        migrated.primaryColor = legacy[2];
        migrated.secondaryColor = legacy[3];
      }
      return migrated;
    });
    // Migração pontual: não depende do maior ID local, que pode incluir clubes
    // criados pelo utilizador. Grava o resultado e uma marca para não repor clubes
    // que o utilizador venha a apagar intencionalmente depois desta actualização.
    let result = migratedTeams;
    try {
      if (window.localStorage.getItem(CLUBS_403_406_MIGRATION_KEY) !== "done") {
        result = mergeMissingDefaultTeams(result, defaults, [403, 404, 405, 406]);
        window.localStorage.setItem(KEY, JSON.stringify(result));
        window.localStorage.setItem(CLUBS_403_406_MIGRATION_KEY, "done");
      }

      // Acrescenta os clubes importados mais recentemente às bases locais antigas.
      // Se o clube já existir numa base personalizada, só completa os caminhos
      // dos assets quando estiverem vazios; as restantes edições são preservadas.
      if (window.localStorage.getItem(CLUBS_413_416_MIGRATION_KEY) !== "done") {
        const recentIds = [413, 414, 415, 416];
        const merged = mergeMissingDefaultTeams(result, defaults, recentIds);
        const recentDefaults = new Map(defaults.filter((team) => recentIds.includes(team.id)).map((team) => [team.id, team]));
        result = merged.map((team) => {
          const source = recentDefaults.get(team.id);
          if (!source) return team;
          return {
            ...team,
            badge: team.badge?.trim() ? team.badge : source.badge,
            stadiumImage: team.stadiumImage?.trim() ? team.stadiumImage : source.stadiumImage,
          };
        });
        window.localStorage.setItem(KEY, JSON.stringify(result));
        window.localStorage.setItem(CLUBS_413_416_MIGRATION_KEY, "done");
      }
    } catch {
      // Mantém a base migrada em memória; tenta novamente numa próxima abertura.
    }
    return result;
  } catch {
    return defaultDatabase();
  }
}

export function saveDatabase(teams: TeamSeed[]) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(KEY, JSON.stringify(teams));
}

export function resetDatabase() {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(KEY);
  window.localStorage.removeItem(CLUBS_403_406_MIGRATION_KEY);
}

export function isCustomDatabase(): boolean {
  if (typeof window === "undefined") return false;
  return window.localStorage.getItem(KEY) !== null;
}

export function serializeDatabase(teams: TeamSeed[]): string {
  return JSON.stringify(teams, null, 2);
}

function toPosition(value: unknown): Position {
  const v = String(value ?? "").toUpperCase() as Position;
  return POSITIONS.includes(v) ? v : "MED";
}

function clampRating(value: unknown): number {
  const n = Number(value);
  if (!Number.isFinite(n)) return 50;
  return Math.max(0, Math.min(100, Math.round(n)));
}

/** Lê e valida um ficheiro JSON de clubes (aceita ficheiros antigos com `division`). */
export function parseDatabase(json: string): TeamSeed[] {
  const raw = JSON.parse(json) as unknown;
  const list = Array.isArray(raw)
    ? raw
    : Array.isArray((raw as { teams?: unknown })?.teams)
      ? ((raw as { teams: unknown[] }).teams)
      : null;
  if (!list) throw new Error("O ficheiro tem de conter uma lista de clubes.");

  const used = new Set<number>();
  const teams: TeamSeed[] = [];
  list.forEach((item, index) => {
    const t = item as RawRec;
    const name = String(t.name ?? "").trim();
    if (!name) return;
    let id = Number(t.id);
    if (!Number.isFinite(id) || id <= 0 || used.has(id)) id = index + 1;
    while (used.has(id)) id += 1;
    used.add(id);
    const players = Array.isArray(t.players)
      ? (t.players as unknown[])
          .map((p) => {
            const ps = p as RawRec;
            const pname = String(ps.name ?? "").trim();
            if (!pname) return null;
            return {
              name: pname,
              position: toPosition(ps.position),
              nationality: String(ps.nationality ?? "POR").toUpperCase(),
              ...(Number.isFinite(Number(ps.rating)) && Number(ps.rating) > 0 ? { rating: clampRating(ps.rating) } : {}),
            } satisfies PlayerSeed;
          })
          .filter((p): p is PlayerSeed => p !== null)
      : undefined;

    teams.push({
      id,
      name,
      country: String(t.country ?? "POR").toUpperCase().slice(0, 3),
      ...(String(t.stadium ?? "").trim() ? { stadium: String(t.stadium).trim() } : {}),
      ...(String(t.city ?? "").trim() ? { city: String(t.city).trim() } : {}),
      ...(Number.isFinite(Number(t.capacity)) && Number(t.capacity) > 0 ? { capacity: Math.floor(Number(t.capacity)) } : {}),
      ...(Number.isFinite(Number(t.founded)) && Number(t.founded) >= 1800 ? { founded: Math.floor(Number(t.founded)) } : {}),
      ...(String(t.stadiumImage ?? "").trim() ? { stadiumImage: String(t.stadiumImage).trim() } : {}),
      rating: clampRating(t.rating),
      badge: String(t.badge ?? ""),
      primaryColor: String(t.primaryColor ?? "#1F6F4A"),
      secondaryColor: String(t.secondaryColor ?? "#FFFFFF"),
      ...(players && players.length ? { players } : {}),
    });
  });
  if (!teams.length) throw new Error("Nenhum clube válido encontrado no ficheiro.");
  return teams;
}

export function nextTeamId(teams: TeamSeed[]): number {
  return teams.reduce((max, t) => Math.max(max, t.id), 0) + 1;
}

/** Países presentes na base de dados, com o número de clubes de cada um. */
export function countryList(teams: TeamSeed[]): { code: string; count: number }[] {
  const counts = new Map<string, number>();
  for (const team of teams) {
    // Bases antigas/importadas podem conter clubes sem código de país.
    // Normaliza aqui para impedir que a ordenação receba um valor undefined.
    const code = String(team?.country ?? "POR").trim().toUpperCase() || "POR";
    counts.set(code, (counts.get(code) ?? 0) + 1);
  }
  return [...counts.entries()]
    .map(([code, count]) => ({ code, count }))
    .sort((a, b) => b.count - a.count || String(a.code).localeCompare(String(b.code)));
}

export function emptyTeam(id: number): TeamSeed {
  return {
    id,
    name: "Novo Clube",
    country: "POR",
    stadium: "",
    city: "",
    stadiumImage: "",
    rating: 50,
    badge: "",
    primaryColor: "#1F6F4A",
    secondaryColor: "#FFFFFF",
    players: [],
  };
}

export function emptyPlayer(): PlayerSeed {
  return { name: "", position: "MED", nationality: "POR" };
}
