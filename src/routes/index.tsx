import { Flag } from "@/components/Flag";
import { Link, createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { GAME_CONFIG } from "@/data/gameConfig";
import { countryList, loadDatabase } from "@/data/db";
import { COUNTRIES } from "@/data/countries";
import type { TeamSeed } from "@/data/schema";
import { TeamIdentity } from "@/components/TeamIdentity";
import { TeamBadge } from "@/components/TeamBadge";
import { GameProvider, useGame } from "@/state/GameProvider";
import { divisionTeamIds, marketPlayers, orderPlayerClubIdsByTransferHistory, totalRounds, userCupTie, userFixture, userTeam } from "@/game/engine";
import { activeSlots, previewDivisions, seasonLabel, seedsForCountries } from "@/game/newGame";
import { formatMoney, getPlayers, sortSquad, teamRating } from "@/game/ratings";
import { validateSquad } from "@/game/players";
import { computeStandings } from "@/game/standings";
import type { GameState, Player, Position, Team } from "@/game/types";
import { compressCareerImage } from "@/game/careerImage";
import { FORMATION_GROUPS } from "@/game/formations";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Mini Elifoot — Gere a tua equipa" },
      { name: "description", content: "Escolhe titulares, joga, faz substituições e sobe de divisão." },
      { property: "og:title", content: "Mini Elifoot — Gere a tua equipa" },
      { property: "og:description", content: "Escolhe titulares, joga, faz substituições e sobe de divisão." },
      
    ],
    links: [
      { rel: "icon", href: `${import.meta.env.BASE_URL}favicon.ico`, type: "image/x-icon" },
    ],
  }),
  component: () => (
    <GameProvider>
      <App />
    </GameProvider>
  ),
});

type Tab = "equipa" | "jogo" | "classificacao" | "calendario" | "transferencias" | "taca" | "historico";
const TABS: [Tab, string][] = [
  ["equipa", "Plantel"],
  ["jogo", "Jogar"],
  ["classificacao", "Classificação"],
  ["calendario", "Calendário"],
  ["transferencias", "Transferências"],
  ["taca", "Taça"],
  ["historico", "Histórico"],
];

const btn =
  "rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:opacity-90 disabled:opacity-40";
const btn2 =
  "rounded-md border border-border bg-secondary px-3 py-1.5 text-sm hover:bg-accent disabled:opacity-40";
const card = "rounded-lg border border-border bg-card p-4";

function App() {
  const { ready, state } = useGame();
  const [entered, setEntered] = useState(false);
  if (!ready) return <div className="min-h-screen bg-background" />;
  if (state) return <div className="min-h-screen bg-background text-foreground"><Game state={state} /></div>;
  if (!entered) return <Landing onEnter={() => setEntered(true)} />;
  return <Start />;
}

function Landing({ onEnter }: { onEnter: () => void }) {
  const background = "https://unsplash.com/photos/kzduobHvW0o/download?force=true&w=2400";
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#101812] text-white">
      <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `linear-gradient(90deg, rgba(5,12,8,.88) 0%, rgba(5,12,8,.55) 52%, rgba(5,12,8,.2) 100%), url("${background}")` }} />
      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/20" />
      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-7xl flex-col justify-between px-6 py-8 sm:px-12 sm:py-10 lg:px-20">
        <div className="max-w-3xl py-20">
          <div className="mb-5 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.3em] text-lime-300">
            <span className="h-px w-10 bg-lime-300" /> A tua equipa. A tua história.
          </div>
          <h1 className="text-6xl font-black uppercase leading-[0.88] tracking-[-0.065em] sm:text-8xl lg:text-[7.5rem]">
            Mini<br /><span className="text-lime-300">Elifoot</span>
          </h1>
          <p className="mt-7 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
            Constrói o plantel. Escolhe a táctica. Vive cada jornada. Leva o teu clube até ao topo.
          </p>
          <button type="button" onClick={onEnter} className="group mt-10 inline-flex items-center gap-5 rounded-sm bg-lime-300 px-7 py-4 text-sm font-black uppercase tracking-[0.16em] text-[#142015] transition hover:bg-lime-200">
            Entrar no jogo <span className="text-xl transition-transform group-hover:translate-x-1">→</span>
          </button>
        </div>
        <footer className="flex flex-wrap items-end justify-between gap-4 border-t border-white/20 pt-5 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/65 sm:text-xs">
          <span>© 2026 Tiago Terraquente</span>
          <span>Versão 1.0</span>
        </footer>
      </div>
    </main>
  );
}

function Start() {
  const { newGame, saveExists, load } = useGame();
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [careerImage, setCareerImage] = useState<string | null>(null);
  const [careerImageBusy, setCareerImageBusy] = useState(false);
  const [careerImageError, setCareerImageError] = useState<string | null>(null);
  const [countrySearch, setCountrySearch] = useState("");
  const [clubSearch, setClubSearch] = useState("");
  const [startingSeason, setStartingSeason] = useState(String(GAME_CONFIG.firstSeasonYear));
  const seasonYear = Number(startingSeason);
  const validSeason = /^\d{4}$/.test(startingSeason) && seasonYear >= 1800 && seasonYear <= 9998;
  const [db] = useState<TeamSeed[]>(() => loadDatabase());
  const countries = useMemo(
    () => [...countryList(db)].sort((a, b) =>
      (COUNTRIES[a.code]?.name ?? a.code).localeCompare(COUNTRIES[b.code]?.name ?? b.code, "pt"),
    ),
    [db],
  );
  const [selected, setSelected] = useState<string[]>(() => [countries[0]?.code ?? "POR"]);
  const filteredCountries = useMemo(() => { const q = countrySearch.trim().toLowerCase(); return countries.filter((c) => !q || (COUNTRIES[c.code]?.name ?? c.code).toLowerCase().includes(q) || c.code.toLowerCase().includes(q)); }, [countries, countrySearch]);
  const [division, setDivision] = useState<number>(GAME_CONFIG.numberOfDivisions);
  const seeds = useMemo(() => seedsForCountries(db, selected), [db, selected]);
  const invalidTeams = useMemo(() => seeds.filter((t) => validateSquad(t.players)), [seeds]);
  const preview = useMemo(() => previewDivisions(seeds), [seeds]);
  const active = preview.filter((p) => p.division > 0).length;
  const reserve = preview.length - active;
  const toggle = (code: string) => setSelected((cur) => (cur.includes(code) ? cur.filter((c) => c !== code) : [...cur, code]));
  const list = preview.filter((p) => p.division === division && (!clubSearch.trim() || p.seed.name.toLowerCase().includes(clubSearch.trim().toLowerCase())));
  const enough = active >= GAME_CONFIG.teamsPerDivision * GAME_CONFIG.numberOfDivisions;
  const canContinueCountries = enough && invalidTeams.length === 0;
  const steps = [
    { number: 1, label: "Época" },
    { number: 2, label: "Países" },
    { number: 3, label: "Imagem" },
    { number: 4, label: "Clube" },
  ] as const;
  const stepTitle = ["", "Define o início da tua história", "Escolhe o universo do jogo", "Dá uma identidade à carreira", "Escolhe o clube que vais liderar"][step];
  return (
    <div className="min-h-screen bg-[#101812] px-4 py-6 text-foreground sm:px-6 sm:py-10">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8 flex items-center justify-between gap-3">
          <button type="button" onClick={() => setStep(1)} className="text-left text-xl font-black uppercase tracking-tight text-white">Mini <span className="text-lime-300">Elifoot</span></button>
          <div className="flex items-center gap-3">
            {saveExists && <button className="rounded-md border border-white/20 px-3 py-2 text-xs font-bold text-white hover:bg-white/10" onClick={load}>Continuar jogo guardado</button>}
            <Link to="/editor" className="rounded-md border border-white/20 px-3 py-2 text-xs font-bold text-white hover:bg-white/10">Editor de clubes</Link>
          </div>
        </div>

        <div className="mb-8">
          <div className="mb-2 flex items-end justify-between gap-4">
            <div>
              <p className="text-[10px] font-black uppercase tracking-[0.25em] text-lime-300">Nova carreira · Passo {step} de 4</p>
              <h1 className="mt-2 text-2xl font-black tracking-tight text-white sm:text-4xl">{stepTitle}</h1>
            </div>
            <span className="font-mono-num text-sm font-bold text-white/45">0{step}/04</span>
          </div>
          <div className="h-1 overflow-hidden rounded-full bg-white/10"><div className="h-full rounded-full bg-lime-300 transition-all duration-500" style={{ width: `${step * 25}%` }} /></div>
          <div className="mt-4 grid grid-cols-4 gap-2">
            {steps.map((item) => (
              <div key={item.number} className={`border-t-2 pt-2 text-[10px] font-bold uppercase tracking-wider sm:text-xs ${step === item.number ? "border-lime-300 text-lime-300" : step > item.number ? "border-lime-300/50 text-white/65" : "border-white/15 text-white/35"}`}>
                <span className="mr-1.5">{step > item.number ? "✓" : `0${item.number}`}</span>{item.label}
              </div>
            ))}
          </div>
        </div>

        {step === 1 && (
          <section className="rounded-xl border border-white/10 bg-white/[0.06] p-5 sm:p-8">
            <p className="mb-5 max-w-xl text-sm leading-relaxed text-white/65">Cada grande história começa numa época. Escolhe o ano em que o teu projecto desportivo arranca.</p>
            <label className="block max-w-sm text-xs font-bold uppercase tracking-wider text-white/70" htmlFor="starting-season">Ano de início</label>
            <input id="starting-season" type="number" inputMode="numeric" min={1800} max={9998} step={1} value={startingSeason} onChange={(e) => setStartingSeason(e.target.value)} className="mt-2 w-full max-w-sm rounded-lg border border-white/15 bg-black/20 px-4 py-4 font-mono-num text-3xl font-bold text-white outline-none focus:border-lime-300" aria-invalid={!validSeason} />
            <p className="mt-3 text-sm text-white/55">A carreira começa em <b className="text-white">{validSeason ? seasonLabel(seasonYear) : "—"}</b> e avança automaticamente no final de cada época.</p>
            {!validSeason && <p className="mt-2 text-sm text-red-300">Introduz um ano entre 1800 e 9998.</p>}
            <div className="mt-8 flex justify-end"><button type="button" disabled={!validSeason} onClick={() => setStep(2)} className="rounded-md bg-lime-300 px-6 py-3 text-sm font-black uppercase tracking-wider text-[#142015] hover:bg-lime-200 disabled:cursor-not-allowed disabled:opacity-40">Continuar para países →</button></div>
          </section>
        )}

        {step === 2 && (
          <section className="rounded-xl border border-white/10 bg-white/[0.06] p-5 sm:p-8">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <p className="max-w-xl text-sm leading-relaxed text-white/65">Escolhe os países que vão compor o universo competitivo da tua carreira.</p>
              <button type="button" className="rounded-md border border-white/20 px-3 py-2 text-xs font-bold text-white hover:bg-white/10" onClick={() => setSelected((current) => current.length === countries.length ? [] : countries.map((c) => c.code))}>{selected.length === countries.length ? "Desseleccionar todos" : "Seleccionar todos"}</button>
            </div>
            <input className="mb-3 w-full rounded-md border border-white/15 bg-black/20 px-3 py-2.5 text-sm text-white placeholder:text-white/35 sm:max-w-sm" placeholder="Pesquisar país…" aria-label="Pesquisar país" value={countrySearch} onChange={(e) => setCountrySearch(e.target.value)} />
            <div className="grid max-h-80 gap-2 overflow-y-auto pr-1 sm:grid-cols-2">
              {filteredCountries.map((c) => (
                <button key={c.code} type="button" onClick={() => toggle(c.code)} className={`${selected.includes(c.code) ? "border-lime-300/70 bg-lime-300/10 text-white" : "border-white/10 bg-black/10 text-white/70 hover:bg-white/10"} flex w-full items-center gap-3 rounded-lg border px-3 py-3 text-left`}>
                  <Flag code={c.code} size={20} /><span className="flex-1 text-sm font-semibold">{COUNTRIES[c.code]?.name ?? c.code}</span><span className="font-mono-num text-xs opacity-60">{c.count}</span>{selected.includes(c.code) && <span className="text-lime-300">✓</span>}
                </button>
              ))}
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
              <p className="text-xs text-white/60"><b className="text-white">{active}</b> clubes nas divisões · {reserve} de fora</p>
              <span className={`text-xs font-bold ${canContinueCountries ? "text-lime-300" : "text-amber-300"}`}>{canContinueCountries ? "Universo competitivo válido" : "Selecção ainda incompleta"}</span>
            </div>
            {!enough && <p className="mt-2 text-sm text-amber-200">São precisos {activeSlots()} clubes. Selecciona mais países ou cria clubes no editor.</p>}
            {invalidTeams.length > 0 && <div className="mt-2 rounded-md border border-red-400/30 bg-red-400/10 p-3 text-sm text-red-200"><b>Há {invalidTeams.length} clube(s) com plantel incompleto.</b> Cada clube precisa de pelo menos 11 jogadores definidos. {invalidTeams.slice(0, 8).map((t) => t.name + " (" + (t.players?.length ?? 0) + "/11)").join(" · ")}{invalidTeams.length > 8 ? " · +" + (invalidTeams.length - 8) + " outros" : ""}</div>}
            <div className="mt-8 flex items-center justify-between gap-3"><button type="button" onClick={() => setStep(1)} className="rounded-md border border-white/20 px-4 py-3 text-sm font-bold text-white/70 hover:bg-white/10">← Voltar</button><button type="button" disabled={!canContinueCountries} onClick={() => setStep(3)} className="rounded-md bg-lime-300 px-6 py-3 text-sm font-black uppercase tracking-wider text-[#142015] hover:bg-lime-200 disabled:cursor-not-allowed disabled:opacity-40">Continuar para imagem →</button></div>
          </section>
        )}

        {step === 3 && (
          <section className="rounded-xl border border-white/10 bg-white/[0.06] p-5 sm:p-8">
            <p className="mb-5 max-w-xl text-sm leading-relaxed text-white/65">Personaliza a tua carreira com uma fotografia. É opcional — podes avançar sem imagem e escolhê-la mais tarde, se necessário.</p>
            <div className="flex flex-wrap items-center gap-3">
              <label className="inline-flex cursor-pointer items-center gap-2 rounded-md bg-lime-300 px-4 py-3 text-sm font-black text-[#142015] hover:bg-lime-200">
                {careerImageBusy ? "A comprimir…" : careerImage ? "Trocar imagem" : "Escolher imagem"}
                <input type="file" accept="image/jpeg,image/png,image/webp" className="hidden" disabled={careerImageBusy} onChange={async (e) => {
                  const file = e.target.files?.[0]; e.target.value = ""; if (!file) return;
                  setCareerImageError(null); setCareerImageBusy(true);
                  try { setCareerImage(await compressCareerImage(file)); }
                  catch (error) { console.error(error); setCareerImageError("Não foi possível processar essa imagem. Escolhe uma fotografia JPG, PNG ou WebP."); }
                  finally { setCareerImageBusy(false); }
                }} />
              </label>
              {careerImage && <button type="button" className="rounded-md border border-white/20 px-3 py-3 text-sm font-bold text-white hover:bg-white/10" onClick={() => setCareerImage(null)} disabled={careerImageBusy}>Remover imagem</button>}
            </div>
            {careerImageError && <p className="mt-3 text-sm text-red-300">{careerImageError}</p>}
            {careerImage && <div className="mt-5 h-48 overflow-hidden rounded-lg border border-white/10 bg-black/20 sm:h-64"><img src={careerImage} alt="Pré-visualização da imagem da carreira" className="h-full w-full object-cover" /></div>}
            <div className="mt-8 flex flex-wrap items-center justify-between gap-3"><button type="button" onClick={() => setStep(2)} className="rounded-md border border-white/20 px-4 py-3 text-sm font-bold text-white/70 hover:bg-white/10">← Voltar</button><div className="flex flex-wrap gap-2"><button type="button" disabled={careerImageBusy} onClick={() => { setCareerImage(null); setStep(4); }} className="rounded-md border border-white/20 px-4 py-3 text-sm font-bold text-white/75 hover:bg-white/10">Avançar sem imagem</button><button type="button" disabled={careerImageBusy} onClick={() => setStep(4)} className="rounded-md bg-lime-300 px-6 py-3 text-sm font-black uppercase tracking-wider text-[#142015] hover:bg-lime-200 disabled:opacity-40">Continuar para clube →</button></div></div>
          </section>
        )}

        {step === 4 && (
          <section className="rounded-xl border border-white/10 bg-white/[0.06] p-5 sm:p-8">
            <p className="mb-5 text-sm leading-relaxed text-white/65">Está tudo preparado. Escolhe o clube que vais liderar e começa a construir a tua história.</p>
            <div className="mb-4 flex flex-wrap items-center gap-2">
              {Array.from({ length: GAME_CONFIG.numberOfDivisions }, (_, i) => i + 1).map((d) => <button key={d} type="button" className={`rounded-md px-4 py-2 text-sm font-bold ${d === division ? "bg-lime-300 text-[#142015]" : "border border-white/15 text-white/65 hover:bg-white/10"}`} onClick={() => setDivision(d)}>Divisão {d}</button>)}
            </div>
            <input className="mb-3 w-full rounded-md border border-white/15 bg-black/20 px-3 py-2.5 text-sm text-white placeholder:text-white/35" placeholder="Pesquisar clube…" aria-label="Pesquisar clube" value={clubSearch} onChange={(e) => setClubSearch(e.target.value)} />
            <div className="grid max-h-[55vh] gap-2 overflow-y-auto pr-1 sm:grid-cols-2">
              {list.map(({ seed: t }) => <button key={t.id} type="button" onClick={() => newGame(t.id, seeds, careerImage, seasonYear)} className="flex items-center justify-between gap-3 rounded-lg border border-white/10 bg-black/10 p-4 text-left text-white transition hover:border-lime-300/70 hover:bg-lime-300/10"><TeamIdentity team={{ ...t, division, budget: 0, playerIds: [], lineup: [] }} /><span className="shrink-0 text-right font-mono-num text-xs text-lime-300">Força {t.rating}</span></button>)}
              {!list.length && <p className="col-span-full rounded-lg border border-dashed border-white/20 px-4 py-8 text-center text-sm text-white/55">Não há clubes nesta divisão com esse nome.</p>}
            </div>
            <div className="mt-6 flex justify-start"><button type="button" onClick={() => setStep(3)} className="rounded-md border border-white/20 px-4 py-3 text-sm font-bold text-white/70 hover:bg-white/10">← Voltar à imagem</button></div>
          </section>
        )}
        <p className="mt-6 text-center text-[10px] font-semibold uppercase tracking-[0.18em] text-white/35">© 2026 Tiago Terraquente · v1.0</p>
      </div>
    </div>
  );
}
function divisionLabel(d: number) {
  return d === 0 ? "Fora das divisões" : `Divisão ${d}`;
}

function TeamIdentityWithFlag({
  team,
  size = 26,
  bold = false,
  className = "",
  reverse = false,
}: {
  team: Team;
  size?: number;
  bold?: boolean;
  className?: string;
  reverse?: boolean;
}) {
  return (
    <span className={`inline-flex items-center gap-2 min-w-0 ${className}`}>
      {reverse ? (
        <>
          <span className={bold ? "font-semibold" : ""}>{team.name}</span>
          <TeamBadge team={team} size={size} />
          <Flag code={team.country} size={16} />
        </>
      ) : (
        <>
          <Flag code={team.country} size={16} />
          <TeamBadge team={team} size={size} />
          <span className={bold ? "font-semibold" : ""}>{team.name}</span>
        </>
      )}
    </span>
  );
}
function ClickableTeamIdentityWithFlag({
  team,
  size = 20,
  reverse = false,
  onClick,
  title,
  className = "",
}: {
  team: Team;
  size?: number;
  reverse?: boolean;
  onClick: () => void;
  title?: string;
  className?: string;
}) {
  return (
    <button
      type="button"
      className={`group inline-flex min-w-0 items-center gap-2 rounded-sm focus:outline-none focus:ring-2 focus:ring-primary/50 ${reverse ? "justify-end" : "justify-start"} ${className}`}
      onClick={onClick}
      title={title}
    >
      {reverse ? (
        <>
          <span className="min-w-0 truncate group-hover:underline">{team.name}</span>
          <TeamBadge team={team} size={size} />
          <Flag code={team.country} size={16} />
        </>
      ) : (
        <>
          <Flag code={team.country} size={16} />
          <TeamBadge team={team} size={size} />
          <span className="min-w-0 truncate group-hover:underline">{team.name}</span>
        </>
      )}
    </button>
  );
}
function stadiumImageSrc(team: Team) {
  const value = team.stadiumImage?.trim();
  if (!value) return "";
  if (value.startsWith("/")) {
    return `${import.meta.env.BASE_URL}${value.replace(/^\/+/, "")}`;
  }
  return `${import.meta.env.BASE_URL}assets/stadiums/${value.replace(/^\/+/, "")}`;
}

function StadiumModal({ team, onClose }: { team: Team; onClose: () => void }) {
  const imageSrc = stadiumImageSrc(team);
  const hasStadium = Boolean(team.stadium?.trim());
  const hasCity = Boolean(team.city?.trim());
  const hasCapacity = typeof team.capacity === "number" && team.capacity > 0;
  if (!imageSrc && !hasStadium && !hasCity && !hasCapacity) return null;
  const mapQuery = encodeURIComponent(
    [team.city?.trim(), COUNTRIES[team.country]?.name ?? team.country].filter(Boolean).join(", "),
  );

  return createPortal(
    <div
      className="game-modal-backdrop fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/70 p-4"
      role="dialog"
      aria-modal="true"
      aria-label={`Estádio de ${team.name}`}
      onClick={onClose}
    >
      <div
        className="game-modal-panel max-h-[calc(100dvh-2rem)] w-full max-w-3xl overflow-y-auto rounded-xl border border-border bg-card shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-3 border-b border-border p-4">
          <div className="min-w-0">
            {hasStadium && <div className="font-club-name text-2xl leading-none">{team.stadium}</div>}
            <div className="mt-1 flex items-center gap-2 text-sm text-muted-foreground">
              <Flag code={team.country} size={16} />
              <span>{[team.city?.trim(), team.name].filter(Boolean).join(" · ")}</span>
            </div>
            {hasCapacity && (
              <div className="mt-1 text-sm text-muted-foreground">
                <span className="font-semibold">Capacidade:</span>{" "}
                {team.capacity!.toLocaleString("pt-PT")} espectadores
              </div>
            )}
          </div>
          <button className={btn2} onClick={onClose} aria-label="Fechar">✕</button>
        </div>
        <div className={`grid gap-4 p-4 ${imageSrc && team.city?.trim() ? "sm:grid-cols-2" : ""}`}>
          {imageSrc && (
            <div className="flex min-h-[180px] items-center justify-center rounded-lg border border-border bg-black/10 p-2">
              <img
                src={imageSrc}
                alt={team.stadium || `Estádio de ${team.name}`}
                className="max-h-[200px] w-full object-contain"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />
            </div>
          )}
          {team.city?.trim() && (
            <div className="overflow-hidden rounded-lg border border-border bg-black/10">
              <iframe
                title={`Localização de ${team.city}`}
                src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
                className="h-[200px] w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          )}
        </div>
      </div>
    </div>,
    document.body,
  );
}

function MatchStadium({ team, imageSrc, onClick, showBackdrop = true }: { team: Team; imageSrc: string; onClick: () => void; showBackdrop?: boolean }) {
  const stadium = team.stadium?.trim();
  const city = team.city?.trim();
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const [previewPosition, setPreviewPosition] = useState<{ top: number; left: number } | null>(null);
  const showPreview = () => {
    const rect = buttonRef.current?.getBoundingClientRect();
    if (!rect) return;
    setPreviewPosition({
      top: Math.min(rect.bottom + 8, window.innerHeight - 150),
      left: Math.max(8, Math.min(rect.left + rect.width / 2 - 128, window.innerWidth - 264)),
    });
  };
  if (!stadium && !city) return null;
  return (
    <>
      {showBackdrop && imageSrc && (
        <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden rounded-lg" aria-hidden="true">
          <img src={imageSrc} alt="" className="absolute inset-0 h-full w-full object-cover object-center opacity-[0.13]" onError={(e) => { e.currentTarget.style.display = "none"; }} />
          <div className="absolute inset-0 bg-gradient-to-r from-card/90 via-card/82 to-card/72" />
          <div className="absolute inset-0 bg-black/20" />
        </div>
      )}
      <div className="relative z-10">
        <button ref={buttonRef} type="button" className="group relative mx-auto inline-flex items-center justify-center gap-2 rounded-sm text-sm text-muted-foreground transition-colors hover:text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50" onClick={onClick} onMouseEnter={showPreview} onMouseLeave={() => setPreviewPosition(null)} onFocus={showPreview} onBlur={() => setPreviewPosition(null)} title={stadium ? `Ver fotografia de ${stadium}` : `Ver localização de ${city}`}>
          <span aria-hidden="true">🏟️</span>
          {stadium && <span className="font-medium">{stadium}</span>}
          {stadium && city && <span>·</span>}
          {city && <span>{city}</span>}
        </button>
      </div>
      {imageSrc && previewPosition && createPortal(
        <div className="pointer-events-none fixed z-[99999] w-64 rounded-lg border border-white/15 bg-black/95 p-1 shadow-2xl" style={{ top: previewPosition.top, left: previewPosition.left }}>
          <img src={imageSrc} alt={stadium || `Estádio de ${team.name}`} className="h-32 w-full rounded-md object-cover" />
          <span className="block px-2 py-1 text-left text-xs text-white/85">{stadium || team.name}</span>
        </div>,
        document.body,
      )}
    </>
  );
}

function StartingLineups({ home, away, state, onPlayerClick, gradient }: { home: Team; away: Team; state: GameState; onPlayerClick: (playerId: number) => void; gradient: string }) {
  const playersFor = (team: Team) =>
    team.lineup
      .map((id) => state.players[id])
      .filter((player): player is Player => Boolean(player));

  const renderList = (team: Team, side: "home" | "away") => {
    const players = playersFor(team);
    const reverse = side === "away";
    return (
      <section className="min-w-0 overflow-hidden rounded-xl border border-white/15 bg-black/20 p-2 text-left shadow-lg backdrop-blur-sm sm:p-3" style={{ textShadow: "0 1px 3px rgba(0,0,0,0.95), 0 0 8px rgba(0,0,0,0.55)" }}>
        <ol className="space-y-0.5">
          {players.map((player, index) => (
            <li key={player.id} className={`flex min-w-0 items-center gap-2 rounded-md px-2 py-2 transition-colors hover:bg-white/5 ${reverse ? "flex-row-reverse text-right" : ""}`}>
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded bg-white/5 font-mono-num text-[10px] font-bold text-white/45">{String(index + 1).padStart(2, "0")}</span>
              <span className="w-7 shrink-0 rounded bg-white/5 py-1 text-center font-mono-num text-[9px] font-black text-white/65">{player.position}</span>
              <Flag code={player.nationality} size={17} />
              <button type="button" className={`min-w-0 flex-1 truncate text-sm font-medium text-white/90 hover:text-white hover:underline ${reverse ? "text-right" : "text-left"}`} onClick={() => onPlayerClick(player.id)}>{player.name}</button>
            </li>
          ))}
        </ol>
      </section>
    );
  };

  return (
    <div className="mx-auto max-w-5xl">
      <div
        className="-mx-3 flex items-center justify-center gap-3 px-3 py-3 sm:-mx-5 sm:px-5 lg:-mx-7 lg:px-7"
        style={{ background: gradient }}
      >
        <span className="h-px flex-1 bg-white/25" />
        <span className="rounded-md border border-white/15 bg-[#10251B] px-3 py-1 text-[10px] font-black uppercase tracking-[0.22em] text-white/75 shadow-sm">Onze inicial</span>
        <span className="h-px flex-1 bg-white/25" />
      </div>
      <div className="mt-3 grid gap-3 md:grid-cols-2">
        {renderList(home, "home")}
        {renderList(away, "away")}
      </div>
    </div>
  );
}

function MatchTeam({ team, side, size = 50 }: { team: Team; side: "home" | "away"; size?: number }) {
  return (
    <div className={`flex min-w-0 flex-1 items-center gap-2 ${side === "home" ? "justify-start" : "justify-end"}`}>
      {side === "home" ? (
        <>
          <TeamBadge team={team} size={size} />
          <span className="font-club-name min-w-0 text-left text-xl leading-none sm:text-2xl" style={{ textShadow: "0 2px 5px rgba(0,0,0,0.95), 0 0 10px rgba(0,0,0,0.65)" }}>{team.name}</span>
        </>
      ) : (
        <>
          <span className="font-club-name min-w-0 text-right text-xl leading-none sm:text-2xl" style={{ textShadow: "0 2px 5px rgba(0,0,0,0.95), 0 0 10px rgba(0,0,0,0.65)" }}>{team.name}</span>
          <TeamBadge team={team} size={size} />
        </>
      )}
    </div>
  );
}

function CoachOffers({ state }: { state: GameState }) {
  const { takeOffer, rejectOffers, deleteSave } = useGame();
  if (state.careerOver) {
    return createPortal(
      <div className="game-modal-backdrop fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/70 p-4" role="dialog" aria-modal="true" aria-labelledby="career-over-title">
        <section className="game-modal-panel w-full max-w-md rounded-xl border border-destructive bg-card p-5 shadow-2xl">
          <div id="career-over-title" className="text-xl font-bold">Fim de carreira</div>
          <p className="mt-2 text-sm text-muted-foreground">O teu clube caiu fora das divisões e ninguém te quis contratar.</p>
          <button className={`${btn} mt-4 w-full`} onClick={deleteSave}>Novo jogo</button>
        </section>
      </div>,
      document.body,
    );
  }
  if (!state.offers.length) return null;
  return createPortal(
    <div className="game-modal-backdrop fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/70 p-4" role="dialog" aria-modal="true" aria-labelledby="coach-offers-title">
      <section className="game-modal-panel my-auto w-full max-w-3xl rounded-xl border border-primary bg-card p-4 shadow-2xl sm:p-6">
        <div className="border-b border-border pb-3">
          <div className="text-[10px] font-bold uppercase tracking-wider text-primary">Nova época · {seasonLabel(state.seasonYear)}</div>
          <h2 id="coach-offers-title" className="mt-1 text-xl font-bold">Propostas para treinador</h2>
          <p className="mt-1 text-sm text-muted-foreground">Recebeste convites de outros clubes para assumir o comando técnico.</p>
          {state.offersMandatory && (
            <p className="mt-2 text-sm font-medium text-destructive">O teu clube caiu fora das divisões: tens de aceitar uma proposta para continuar a carreira.</p>
          )}
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {state.offers.map((id) => {
            const t = state.teams[id];
            if (!t) return null;
            return (
              <div key={id} className="flex flex-col rounded-lg border border-border p-3">
                <TeamIdentityWithFlag team={t} />
                <div className="mt-2 text-xs text-muted-foreground">
                  {divisionLabel(t.division)} · Rating {teamRating(t, state.players)} · {formatMoney(t.budget)}
                </div>
                <button className={`${btn} mt-3 w-full`} onClick={() => takeOffer(id)}>Aceitar convite</button>
              </div>
            );
          })}
        </div>
        {!state.offersMandatory && (
          <div className="mt-4 flex justify-end border-t border-border pt-3">
            <button className={btn2} onClick={rejectOffers}>
              Recusar convites e continuar no {userTeam(state).name}
            </button>
          </div>
        )}
      </section>
    </div>,
    document.body,
  );
}

function PlayerBids({ state }: { state: GameState }) {
  const { takeBid, refuseBid, counterBid } = useGame();
  const bids = state.bids ?? [];
  const [closed, setClosed] = useState(false);
  const [editingPlayerId, setEditingPlayerId] = useState<number | null>(null);
  const [counterAmount, setCounterAmount] = useState("");

  useEffect(() => {
    setClosed(false);
    setEditingPlayerId(null);
  }, [bids.map((bid) => bid.playerId).join(",")]);

  if (!bids.length || state.match || closed) return null;

  const submitCounter = (playerId: number) => {
    const amount = Math.round(Number(counterAmount));
    if (!Number.isFinite(amount) || amount <= 0) return;
    counterBid(playerId, amount);
    setEditingPlayerId(null);
    setCounterAmount("");
  };

  return createPortal(
    <div className="game-modal-backdrop fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/70 p-4" role="dialog" aria-modal="true" aria-labelledby="player-bids-title">
      <section className="game-modal-panel my-auto max-h-[calc(100dvh-2rem)] w-full max-w-3xl overflow-y-auto rounded-xl border border-primary/40 bg-card p-4 shadow-2xl sm:p-6">
        <div className="flex items-start justify-between gap-3 border-b border-border pb-3">
          <div>
            <div className="text-[10px] font-bold uppercase tracking-wider text-primary">Mercado de transferências</div>
            <h2 id="player-bids-title" className="mt-1 text-xl font-bold">Propostas pelos teus jogadores</h2>
          </div>
          <button type="button" className={btn2} onClick={() => setClosed(true)} aria-label="Fechar propostas">✕</button>
        </div>

        <div className="mt-4 space-y-3">
          {bids.map((bid) => {
            const player = state.players[bid.playerId];
            const club = state.teams[bid.teamId];
            if (!player || !club) return null;
            const editing = editingPlayerId === bid.playerId;
            return (
              <article key={bid.playerId} className="rounded-lg border border-border bg-background/50 p-3 sm:p-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="min-w-0">
                    <TeamIdentityWithFlag team={club} size={28} />
                    <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm">
                      <span>Oferta por</span>
                      <span className="inline-flex items-center gap-1 font-semibold">
                        <Flag code={player.nationality} size={16} />
                        {player.name}
                      </span>
                      <span className="text-muted-foreground">({player.position} · rating {player.rating})</span>
                    </div>
                    <div className="mt-1 text-xs text-muted-foreground">
                      Valor de mercado: {formatMoney(player.transferValue)}
                    </div>
                  </div>
                  <div className="shrink-0 rounded-lg border border-primary/25 bg-primary/5 px-3 py-2 text-right">
                    <div className="text-[9px] font-bold uppercase tracking-wider text-muted-foreground">Proposta</div>
                    <div className="font-mono-num text-lg font-black text-primary">{formatMoney(bid.amount)}</div>
                  </div>
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  <button type="button" className={btn} onClick={() => takeBid(bid.playerId)}>Aceitar</button>
                  <button type="button" className={btn2} onClick={() => {
                    setEditingPlayerId(editing ? null : bid.playerId);
                    setCounterAmount(String(Math.round(bid.amount * 1.1)));
                  }}>{editing ? "Cancelar contraproposta" : "Contrapropor"}</button>
                  <button type="button" className={btn2} onClick={() => refuseBid(bid.playerId)}>Recusar</button>
                </div>
                {editing && (
                  <div className="mt-3 rounded-lg border border-primary/25 bg-primary/[0.04] p-3">
                    <label className="block text-xs font-semibold" htmlFor={`counter-bid-${bid.playerId}`}>Valor da contraproposta (€)</label>
                    <div className="mt-2 flex flex-wrap items-center gap-2">
                      <input
                        id={`counter-bid-${bid.playerId}`}
                        type="number"
                        min="1"
                        step="1"
                        inputMode="numeric"
                        value={counterAmount}
                        onChange={(event) => setCounterAmount(event.target.value)}
                        className="min-w-0 flex-1 rounded-md border border-border bg-background px-3 py-2 font-mono-num text-sm"
                      />
                      <button type="button" className={btn} disabled={!Number.isFinite(Number(counterAmount)) || Number(counterAmount) <= 0} onClick={() => submitCounter(bid.playerId)}>Enviar contraproposta</button>
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </section>
    </div>,
    document.body,
  );
}

function Game({ state }: { state: GameState }) {
  const { message, setMessage, save, deleteSave } = useGame();
  const [tab, setTab] = useState<Tab>("equipa");
  const [viewPlayerId, setViewPlayerId] = useState<number | null>(null);
  const openPlayer = (playerId: number) => setViewPlayerId(playerId);
  const [showCareerImageSettings, setShowCareerImageSettings] = useState(false);
  const [stadiumOpen, setStadiumOpen] = useState(false);
  const previousRoundRef = useRef(state.round);
  const [showTransferWindowReminder, setShowTransferWindowReminder] = useState(false);
  useEffect(() => {
    if (previousRoundRef.current === 9 && state.round === 10) setShowTransferWindowReminder(true);
    previousRoundRef.current = state.round;
  }, [state.round]);

  useEffect(() => {
    if (!message) return;
    const timeout = window.setTimeout(() => setMessage(null), 4500);
    return () => window.clearTimeout(timeout);
  }, [message, setMessage]);
  const team = userTeam(state);
  const stadiumBackground = stadiumImageSrc(team);
  const activeTab: Tab = state.match ? "jogo" : tab;
  const standingsRows = computeStandings(state.leagues[team.division] ?? [], divisionTeamIds(state, team.division));
  const userStandingIndex = standingsRows.findIndex((row) => row.teamId === team.id);
  const careerStanding = userStandingIndex >= 0
    ? { position: userStandingIndex + 1, points: standingsRows[userStandingIndex].points }
    : null;
  const upcomingFixture = userFixture(state);
  const upcomingCupTie = userCupTie(state);
  const nextIsCup = Boolean(upcomingCupTie && upcomingFixture && upcomingFixture.homeGoals !== null && upcomingFixture.awayGoals !== null);
  const nextHomeId = nextIsCup ? upcomingCupTie!.homeId : upcomingFixture?.homeId;
  const nextAwayId = nextIsCup ? upcomingCupTie!.awayId : upcomingFixture?.awayId;
  const nextOpponentId = nextHomeId === team.id ? nextAwayId : nextAwayId === team.id ? nextHomeId : undefined;
  const nextOpponent = nextOpponentId === undefined ? null : state.teams[nextOpponentId] ?? null;
  const nextIsHome = nextHomeId === team.id;

  return (
    <div className="relative min-h-screen">
      {state.careerImage && (
        <div
          className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
          aria-hidden="true"
        >
          <img
            src={state.careerImage}
            alt=""
            className="h-full w-full object-cover opacity-[0.22] blur-[1px]"
          />
          <div className="absolute inset-0 bg-background/30" />
        </div>
      )}

      <div className="relative z-10 mx-auto max-w-5xl px-4 py-6">
        <header
          className="relative overflow-visible rounded-xl border border-white/10 px-4 py-3 shadow-lg sm:px-5"
        >
        <div
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-xl"
          style={{ background: `linear-gradient(110deg, ${team.primaryColor} 0%, ${team.primaryColor} 38%, ${team.secondaryColor} 100%)` }}
          aria-hidden="true"
        >
          {stadiumBackground && (
            <img
              src={stadiumBackground}
              alt=""
              className="absolute inset-y-0 right-0 h-full w-[72%] object-cover object-center opacity-60"
              style={{
                maskImage: "linear-gradient(to right, transparent 0%, black 34%, black 100%)",
                WebkitMaskImage: "linear-gradient(to right, transparent 0%, black 34%, black 100%)",
              }}
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
            />
          )}
          <div
            className="absolute inset-0"
            style={{
              background: stadiumBackground
                ? `linear-gradient(90deg, ${team.primaryColor} 0%, ${team.primaryColor}D9 34%, ${team.primaryColor}66 61%, rgba(0,0,0,0.28) 100%)`
                : "rgba(0,0,0,0.35)",
            }}
          />
        </div>
        <div className="relative flex items-stretch gap-3 sm:gap-4">
          <button
            type="button"
            className="flex w-[76px] shrink-0 self-stretch items-center justify-center rounded-xl bg-black/25 px-2 shadow-md ring-1 ring-white/25 sm:w-[104px]"
            onClick={() => setStadiumOpen(true)}
            aria-label={`Ver estádio de ${team.name}`}
          >
            <TeamBadge team={team} size={82} />
          </button>
          <div className="min-w-0 flex-1 space-y-3">
            <div className="flex min-w-0 items-start justify-between gap-3">
              <div className="min-w-0 text-white drop-shadow-[0_2px_3px_rgba(0,0,0,0.75)]">
                <div className="font-club-name text-2xl font-bold leading-tight tracking-tight sm:text-3xl">
                  {team.name}
                </div>
                {team.founded ? <div className="mt-0.5 text-xs font-medium text-white/80">Fundado em {team.founded}</div> : null}
              </div>
              <details className="relative shrink-0 text-white">
                <summary className="cursor-pointer list-none rounded-lg border border-white/25 bg-black/25 px-3 py-2 text-sm font-semibold shadow-sm hover:bg-black/35 focus:outline-none focus:ring-2 focus:ring-white/70">
                  ☰ <span className="hidden sm:inline">Gestão</span>
                </summary>
                <div className="absolute right-0 top-full z-50 mt-2 min-w-44 rounded-lg border border-border bg-card p-1.5 text-foreground shadow-xl">
                  <button className="w-full rounded-md px-3 py-2 text-left text-sm hover:bg-accent" onClick={save}>Guardar carreira</button>
                  <button className="w-full rounded-md px-3 py-2 text-left text-sm hover:bg-accent" onClick={() => setShowCareerImageSettings(true)}>Imagem da carreira</button>
                  <div className="my-1 border-t border-border" />
                  <button
                    className="w-full rounded-md px-3 py-2 text-left text-sm text-destructive hover:bg-destructive/10 disabled:cursor-not-allowed disabled:opacity-40"
                    disabled={Boolean(state.match)}
                    title={state.match ? "Termina a partida antes de iniciar um novo jogo" : undefined}
                    onClick={() => confirm("Apagar o jogo e começar de novo?") && deleteSave()}
                  >
                    Novo jogo
                  </button>
                </div>
              </details>
            </div>
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-white drop-shadow-sm sm:text-sm">
              <span className="rounded-md bg-black/25 px-2.5 py-1.5">Época {seasonLabel(state.seasonYear)}</span>
              <span className="rounded-md bg-black/25 px-2.5 py-1.5">{divisionLabel(team.division)}</span>
              <span className="rounded-md bg-black/25 px-2.5 py-1.5">Jornada {state.round}/{totalRounds(state)}</span>
              <span className="rounded-md bg-black/25 px-2.5 py-1.5">Rating {teamRating(team, state.players)}</span>
              <span className="rounded-md bg-black/25 px-2.5 py-1.5">Orçamento {formatMoney(team.budget)}</span>
              {careerStanding && <span className="rounded-md bg-white/20 px-2.5 py-1.5 ring-1 ring-white/20">{careerStanding.position}.º · {careerStanding.points} pts</span>}
            </div>
            <div className="flex flex-wrap items-center gap-2 rounded-lg border border-white/15 bg-black/20 px-3 py-2 text-sm text-white shadow-sm">
              <span className="text-[10px] font-bold uppercase tracking-wider text-white/70">Próximo jogo</span>
              {nextOpponent ? (
                <>
                  <span className="font-semibold">{nextOpponent.name}</span>
                  <span className="rounded bg-white/15 px-2 py-0.5 text-xs font-bold">{nextIsHome ? "CASA" : "FORA"}</span>
                  <span className="text-xs text-white/75">{nextIsCup ? "Taça" : "Liga"}</span>
                </>
              ) : <span className="text-white/75">Sem jogo agendado</span>}
            </div>
          </div>
        </div>
      </header>

      {showTransferWindowReminder && !state.match && (
        <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-primary/35 bg-primary/10 px-4 py-3" role="status">
          <div className="min-w-0">
            <div className="text-sm font-bold">A janela de transferências reabriu</div>
            <p className="mt-0.5 text-xs text-muted-foreground">Tens novamente acesso ao mercado nas jornadas 10 e 11.</p>
          </div>
          <div className="flex shrink-0 gap-2">
            <button type="button" className={btn} onClick={() => { setTab("transferencias"); setShowTransferWindowReminder(false); }}>Ver mercado</button>
            <button type="button" className={btn2} onClick={() => setShowTransferWindowReminder(false)} aria-label="Fechar aviso">✕</button>
          </div>
        </div>
      )}

      {stadiumOpen && (
        <StadiumModal
          team={team}
          onClose={() => setStadiumOpen(false)}
        />
      )}

      <nav aria-label="Navegação da carreira" className="mt-4 w-full pb-2">
        <div className="flex w-full gap-1">
          {TABS.map(([id, label]) => {
            const selected = activeTab === id;
            const locked = Boolean(state.match) && id !== "jogo";
            return (
              <button
                key={id}
                type="button"
                disabled={locked}
                aria-current={selected ? "page" : undefined}
                aria-disabled={locked}
                title={locked ? "Disponível após terminar o jogo" : undefined}
                onClick={() => setTab(id)}
                className={`min-w-0 rounded-lg px-1.5 py-2.5 text-[10px] font-semibold sm:px-2 sm:text-xs ${["flex-[0.75]","flex-[0.65]","flex-[1.15]","flex-[0.95]","flex-[1.2]","flex-[0.55]","flex-[0.85]"][TABS.findIndex(([tabId]) => tabId === id)]} ${selected
                  ? "relative border-2 border-primary bg-primary font-extrabold text-primary-foreground shadow-md ring-2 ring-primary/25"
                  : "border border-border bg-card/90 text-muted-foreground transition-colors hover:border-primary/60 hover:bg-accent hover:text-foreground disabled:cursor-not-allowed disabled:opacity-35"}`}
              >
                {label}
                {locked && <span className="ml-1.5 text-[10px]" aria-hidden="true">🔒</span>}
              </button>
            );
          })}
        </div>
      </nav>

      {message && createPortal(
        <div className="pointer-events-none fixed inset-0 z-[100] flex items-center justify-center p-4" aria-live="assertive" aria-atomic="true">
          <div className="pointer-events-auto w-full max-w-lg animate-in fade-in zoom-in-95 rounded-xl border border-primary/50 bg-card px-5 py-4 text-center text-sm shadow-2xl">
            <div className="flex items-start justify-between gap-4">
              <p className="flex-1 py-1 font-medium leading-relaxed">{message}</p>
              <button type="button" className="shrink-0 rounded-md px-2 py-1 text-muted-foreground hover:bg-accent hover:text-foreground" onClick={() => setMessage(null)} aria-label="Fechar mensagem">✕</button>
            </div> 
          </div>
        </div>,
        document.body,
      )}

      {state.celebration && <CelebrationPopup state={state} />}

        {state.seasonReview && <SeasonReviewBanner state={state} />}

        <CoachOffers state={state} />
      <PlayerBids state={state} />

      <main className="mt-4">
        {activeTab === "equipa" && <Squad state={state} team={team} onPlayerClick={openPlayer} />}
        {activeTab === "jogo" && <Match state={state} onPlayerClick={openPlayer} />}
        {activeTab === "classificacao" && <Standings state={state} />}
        {activeTab === "calendario" && <Calendar state={state} />}
        {activeTab === "transferencias" && <Transfers state={state} onPlayerClick={openPlayer} />}
        {activeTab === "taca" && <CupView state={state} />}
        {activeTab === "historico" && <History state={state} />}
      </main>
      </div>
      {showCareerImageSettings && <CareerImageSettings state={state} onClose={() => setShowCareerImageSettings(false)} />}
      {viewPlayerId !== null && state.players[viewPlayerId] && <PlayerProfileModal state={state} playerId={viewPlayerId} onClose={() => setViewPlayerId(null)} />}
    </div>
  );
}

function CareerImageSettings({ state, onClose }: { state: GameState; onClose: () => void }) {
  const { setCareerImage } = useGame();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const choose = async (file: File | undefined) => {
    if (!file) return;
    setError(null);
    setBusy(true);
    try {
      const image = await compressCareerImage(file);
      setCareerImage(image);
    } catch (e) {
      console.error(e);
      setError("Não foi possível processar essa imagem. Escolhe uma fotografia JPG, PNG ou WebP.");
    } finally {
      setBusy(false);
    }
  };

  const remove = () => {
    setCareerImage(null);
  };

  return (
    <div className="game-modal-backdrop fixed inset-0 z-[60] flex items-start justify-center overflow-y-auto bg-black/70 p-4" role="dialog" aria-modal="true">
      <div className="game-modal-panel max-h-[calc(100dvh-2rem)] w-full max-w-md overflow-y-auto rounded-xl border border-border bg-card p-5 shadow-2xl">
        <div className="flex items-center justify-between gap-3">
          <div>
            <div className="font-semibold">Imagem da carreira</div>
            <div className="text-xs text-muted-foreground">Fica como fundo discreto em todos os menus.</div>
          </div>
          <button className={btn2} onClick={onClose}>✕</button>
        </div>
        {state.careerImage && (
          <div className="mt-4 h-36 overflow-hidden rounded-md border border-border">
            <img src={state.careerImage} alt="" className="h-full w-full object-cover opacity-70" />
          </div>
        )}
        <div className="mt-4 flex flex-wrap gap-2">
          <label className="inline-flex cursor-pointer items-center gap-2 rounded-md border border-border bg-secondary px-3 py-2 text-sm hover:bg-accent">
            📷 {busy ? "A comprimir…" : state.careerImage ? "Trocar imagem" : "Escolher imagem"}
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              className="hidden"
              disabled={busy}
              onChange={(e) => {
                const file = e.target.files?.[0];
                e.target.value = "";
                void choose(file);
              }}
            />
          </label>
          {state.careerImage && <button className={btn2} onClick={remove} disabled={busy}>Remover</button>}
        </div>
        {error && <div className="mt-2 text-xs text-destructive">{error}</div>}
      </div>
    </div>
  );
}

function SeasonReviewBanner({ state }: { state: GameState }) {
  const { continueSeason } = useGame();
  const [viewTeamId, setViewTeamId] = useState<number | null>(null);
  const review = state.seasonReview;
  if (!review) return null;

  const cupWinner = review.cupWinnerId === state.userTeamId;
  const champion = review.userDivision === 1 && review.userPosition === 1;
  const rows = computeStandings(
    state.leagues[review.userDivision] ?? [],
    divisionTeamIds(state, review.userDivision),
  );
  const { promotionSpots, relegationSpots, numberOfDivisions } = GAME_CONFIG;
  const reserveCount = Object.values(state.teams).filter((t) => t.division === 0).length;
  const lastDivisionRelegationSpots = Math.min(relegationSpots, reserveCount);

  return createPortal(
    <div className="game-modal-backdrop fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/70 p-3 sm:p-5" role="dialog" aria-modal="true" aria-labelledby="season-review-title">
      <section className="game-modal-panel my-auto max-h-[calc(100dvh-1.5rem)] w-full max-w-5xl overflow-y-auto rounded-xl border border-border bg-background p-3 shadow-2xl sm:max-h-[calc(100dvh-2.5rem)] sm:p-5">
        <div className="mx-auto max-w-4xl">
        <div className={card}>
          <div className="text-center">
            <div className="text-4xl">📋</div>
            <h2 id="season-review-title" className="mt-2 text-2xl font-black">Época {review.season} terminada</h2>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-border/80 bg-gradient-to-br from-card to-muted/50 p-4 text-center shadow-sm">
              <div className="text-[10px] font-bold uppercase tracking-[0.18em] text-muted-foreground">Divisão</div>
              <div className="mt-1 font-mono-num text-3xl font-black tracking-tight">{review.userDivision}</div>
            </div>
            <div className="rounded-xl border border-primary/25 bg-gradient-to-br from-primary/10 via-card to-card p-4 text-center shadow-sm">
              <div className="text-[10px] font-bold uppercase tracking-[0.18em] text-muted-foreground">Classificação</div>
              <div className="mt-1 font-mono-num text-3xl font-black tracking-tight text-primary">{review.userPosition}.º</div>
            </div>
            <div className="rounded-xl border border-border/80 bg-gradient-to-br from-card to-muted/50 p-4 text-center shadow-sm">
              <div className="text-[10px] font-bold uppercase tracking-[0.18em] text-muted-foreground">Pontos</div>
              <div className="mt-1 font-mono-num text-3xl font-black tracking-tight">{review.userPoints}</div>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap justify-center gap-3 text-sm">
            {champion && <span>🏆 Campeão da Liga</span>}
            {cupWinner && <span>🏆 Vencedor da Taça</span>}
            {!champion && !cupWinner && (
              <span className="text-muted-foreground">
                {review.outcome === "promoted"
                  ? "⬆️ Promoção"
                  : review.outcome === "relegated"
                    ? "⬇️ Despromoção"
                    : review.outcome === "out"
                      ? "❌ Fora das divisões"
                      : "↔️ Mantém a divisão"}
              </span>
            )}
          </div>

          <div className="mt-6 grid gap-4 lg:grid-cols-[1fr_280px]">
            <div className="rounded-md border border-border bg-card p-3">
              <div className="mb-2 font-semibold">
                Classificação final — Divisão {review.userDivision}
              </div>
              <table className="w-full text-sm">
                <thead className="text-left text-xs text-muted-foreground">
                  <tr>
                    <th>#</th>
                    <th>Equipa</th>
                    <th className="text-right">J</th>
                    <th className="text-right">GM-GS</th>
                    <th className="text-right">Pts</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r, i) => {
                    const t = state.teams[r.teamId] as Team;
                    const isDivisionOneChampion = review.userDivision === 1 && i === 0;
                    const isPromoted = review.userDivision > 1 && i < promotionSpots;
                    const isRelegated = review.userDivision < numberOfDivisions
                      ? i >= rows.length - relegationSpots
                      : lastDivisionRelegationSpots > 0 && i >= rows.length - lastDivisionRelegationSpots;
                    const rowClass = isDivisionOneChampion
                      ? "bg-[#DFD32B]/10"
                      : isPromoted
                        ? "bg-green-500/10 text-green-700 dark:text-green-300"
                        : isRelegated
                          ? "bg-red-500/10 text-red-700 dark:text-red-300"
                          : t.id === state.userTeamId
                            ? "bg-primary/10 font-bold"
                            : "";
                    const positionClass = isDivisionOneChampion
                      ? "text-[#DFD32B] font-bold"
                      : isPromoted
                        ? "text-green-700 dark:text-green-300 font-bold"
                        : isRelegated
                          ? "text-red-700 dark:text-red-300 font-bold"
                          : "";
                    const teamClass = isDivisionOneChampion
                      ? "text-[#DFD32B] font-semibold"
                      : isPromoted
                        ? "text-green-700 dark:text-green-300 font-semibold"
                        : isRelegated
                          ? "text-red-700 dark:text-red-300 font-semibold"
                          : "";
                    return (
                      <tr key={r.teamId} className={`border-t border-border ${rowClass}`}>
                        <td className={`py-1.5 font-mono-num ${positionClass}`}>{i + 1}</td>
                        <td className={teamClass}>
                  {t.id === state.userTeamId ? (
                    <TeamIdentityWithFlag team={t} size={20} />
                  ) : (
                    <button
                      type="button"
                      className="rounded-sm text-left hover:underline focus:outline-none focus:ring-2 focus:ring-primary/50"
                      onClick={() => setViewTeamId(t.id)}
                      title={`Ver plantel de ${t.name}`}
                    >
                      <TeamIdentityWithFlag team={t} size={20} />
                    </button>
                  )}
                </td>
                        <td className="text-right font-mono-num">{r.played}</td>
                        <td className="text-right font-mono-num">{r.goalsFor}-{r.goalsAgainst}</td>
                        <td className="text-right font-mono-num">{r.points}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div className="space-y-4">
              <div className="flex min-h-[220px] flex-col justify-center rounded-xl border border-amber-500/30 bg-gradient-to-br from-amber-500/10 via-card to-card p-5 shadow-sm">
                <div className="mb-4 flex items-center gap-2 font-bold"><span className="text-2xl">🏆</span><span>Taça</span></div>
                <div className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">Vencedor</div>
                <div className="mt-3 text-base font-semibold">
                  {review.cupWinnerId !== null && state.teams[review.cupWinnerId] ? (
                    <TeamIdentityWithFlag team={state.teams[review.cupWinnerId] as Team} size={32} />
                  ) : (
                    <span className="text-muted-foreground">—</span>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6">
            <TopScorers state={state} division={review.userDivision} stats={review.scorers} />
          </div>

          {(() => {
            const clubPrize = (review.prizes ?? []).find((prize) => prize.teamId === state.userTeamId);
            return (
              <div className="mt-4 rounded-md border border-border bg-card p-3">
                <div className="mb-1 font-semibold">Prémios financeiros da época</div>
                {clubPrize ? (
                  <>
                    <div className="mb-2 text-2xl font-black text-green-600 dark:text-green-400">+{formatMoney(clubPrize.amount)}</div>
                    <ul className="space-y-1 text-sm text-muted-foreground">
                      {clubPrize.awards.map((award) => <li key={award}>✓ {award}</li>)}
                    </ul>
                  </>
                ) : (
                  <div className="text-sm text-muted-foreground">O clube não recebeu prémios financeiros esta época.</div>
                )}
              </div>
            );
          })()}

          {(() => {
            const changes = (review.playerDevelopment ?? [])
              .filter((item) => state.teams[state.userTeamId]?.playerIds.includes(item.playerId))
              .sort((a, b) => b.change - a.change || b.appearances - a.appearances);
            return (
              <div className="mt-4 rounded-md border border-border bg-card p-3">
                <div className="mb-1 font-semibold">Evolução do plantel</div>
                {changes.length ? (
                  <div className="grid gap-1 sm:grid-cols-2">
                    {changes.map((item) => {
                      const player = state.players[item.playerId];
                      if (!player) return null;
                      return (
                        <div key={item.playerId} className="flex items-center justify-between gap-2 border-t border-border py-1.5 text-sm">
                          <span className="min-w-0 truncate">{player.name} <span className="text-xs text-muted-foreground">({player.position})</span></span>
                          <span className="shrink-0 text-right font-mono-num">{item.appearances}/{item.matchesPlayed} jogos · {item.previousRating} → <b>{item.newRating}</b> <span className={item.change > 0 ? "text-green-600" : "text-red-600"}>{item.change > 0 ? `+${item.change}` : item.change}</span></span>
                        </div>
                      );
                    })}
                  </div>
                ) : <div className="text-sm text-muted-foreground">Não houve alterações de rating no teu plantel esta época.</div>}
              </div>
            );
          })()}

          <div className="mt-6 flex justify-center">
            <button className={btn} onClick={continueSeason}>
              Continuar para a nova época
            </button>
          </div>
        </div>
        </div>
        {viewTeamId !== null && state.teams[viewTeamId] && (
          <TeamSquadModal state={state} team={state.teams[viewTeamId] as Team} onClose={() => setViewTeamId(null)} />
        )}
      </section>
    </div>,
    document.body,
  );
}
function CelebrationPopup({ state }: { state: GameState }) {
  const { dismissCelebration } = useGame();
  const celebration = state.celebration;
  if (!celebration) return null;
  const team = state.teams[celebration.teamId] as Team;
  const title = celebration.type === "double" ? "DOBRADINHA!" : celebration.type === "league" ? "CAMPEÕES!" : celebration.type === "cup" ? "VENCEDORES DA TAÇA!" : "SUBIDA DE DIVISÃO!";
  const celebratesTitle = celebration.type === "league" || celebration.type === "cup" || celebration.type === "double";
  const confettiColors = ["#f5c542", "#f97316", "#22c55e", "#3b82f6", "#ec4899", "#a78bfa"];

  return (
    <div className="game-modal-backdrop fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/70 p-4">
      {celebratesTitle && <>
        <style>{`@keyframes trophy-confetti-fall { 0% { transform: translate3d(0,-12vh,0) rotate(0deg); opacity: 0; } 10% { opacity: 1; } 100% { transform: translate3d(var(--confetti-drift),110vh,0) rotate(var(--confetti-spin)); opacity: 0.9; } } @media (prefers-reduced-motion: reduce) { .trophy-confetti { animation: none !important; display: none; } }`}</style>
        <div className="pointer-events-none fixed inset-0 z-[1] overflow-hidden" aria-hidden="true">
          {Array.from({ length: 42 }, (_, i) => <span key={i} className="trophy-confetti absolute top-0 h-2.5 w-1.5 rounded-[1px]" style={{ left: `${(i * 47 + 9) % 100}%`, backgroundColor: confettiColors[i % confettiColors.length], animation: `trophy-confetti-fall ${2.6 + (i % 7) * 0.22}s linear ${(i % 11) * 0.17}s infinite`, ["--confetti-drift"]: `${(i % 2 ? 1 : -1) * (18 + (i % 5) * 9)}px`, ["--confetti-spin"]: `${(i % 2 ? 1 : -1) * (360 + (i % 4) * 180)}deg` } as React.CSSProperties} />)}
        </div>
      </>}
      <div className="game-modal-panel relative z-[2] mt-8 max-h-[calc(100dvh-4rem)] w-full max-w-md overflow-y-auto rounded-xl border border-primary bg-card p-6 text-center shadow-2xl">
        {celebration.type === "cup" ? (
          <>
            <div className="text-5xl grayscale-[1] brightness-90">🏆</div>
            <div className="mt-3 text-2xl font-black tracking-wide text-primary">{title}</div>
            <div className="mt-4 flex justify-center"><TeamBadge team={team} size={76} /></div>
            <div className="mt-3 text-lg font-semibold">{team?.name}</div>
            <div className="mt-1 text-sm text-muted-foreground">{celebration.season}</div>
          </>
        ) : (
          <>
            <div className="flex items-center justify-center gap-1 text-5xl">{celebration.type === "double" ? <><span>🏆</span><span className="grayscale-[1] brightness-90">🏆</span></> : celebration.type === "promotion" ? "⬆️🏆" : "🏆"}</div>
            <div className="mt-3 text-2xl font-black tracking-wide text-primary">{title}</div>
            {(celebration.type === "double" || celebration.type === "league") && <div className="mt-4 flex justify-center"><TeamBadge team={team} size={76} /></div>}
            <div className="mt-2 text-lg font-semibold">{team?.name}</div>
            <div className="mt-1 text-sm text-muted-foreground">{celebration.season}</div>
            {celebration.type === "promotion" && <div className="mt-4 text-sm">⬆️ Subida de divisão</div>}
          </>
        )}
        <button className={btn + " mt-6"} onClick={dismissCelebration}>Continuar</button>
      </div>
    </div>
  );
}

function lineupCounts(ids: number[], players: Record<number, Player>) {
  const c: Record<Position, number> = { GR: 0, DEF: 0, MED: 0, AV: 0 };
  for (const p of getPlayers(ids, players)) c[p.position]++;
  return c;
}

function Squad({ state, team, onPlayerClick }: { state: GameState; team: Team; onPlayerClick: (playerId: number) => void }) {
  const { setLineup } = useGame();
  const formations = FORMATION_GROUPS;
  const selectedFormation = team.lineupFormation ?? { DEF: GAME_CONFIG.startingLineup.DEF, MED: GAME_CONFIG.startingLineup.MED, AV: GAME_CONFIG.startingLineup.AV };
  const squad = sortSquad(getPlayers(team.playerIds, state.players));
  const selectedFormationName = formations.flatMap((group) => group.formations).find(
    (f) => f.DEF === selectedFormation.DEF && f.MED === selectedFormation.MED && f.AV === selectedFormation.AV,
  )?.name ?? [selectedFormation.DEF, selectedFormation.MED, selectedFormation.AV].join("-");
  const activeLineup = team.lineup.filter((id) => (state.suspensions?.[id] ?? 0) <= 0);
  const counts = lineupCounts(activeLineup, state.players);
  const suspended = squad.filter((p) => (state.suspensions?.[p.id] ?? 0) > 0);
  const disabledIds = squad.filter((p) => {
    if ((state.suspensions?.[p.id] ?? 0) > 0) return true;
    if (activeLineup.includes(p.id)) return false;
    return counts[p.position] >= (p.position === "GR" ? 1 : selectedFormation[p.position]);
  }).map((p) => p.id);
  const chooseFormation = (formation: typeof formations[number]["formations"][number]) => {
    const available = squad.filter((p) => (state.suspensions?.[p.id] ?? 0) <= 0);
    const chosen = (["GR", "DEF", "MED", "AV"] as const).flatMap((position) =>
      available.filter((p) => p.position === position).sort((a, b) => b.rating - a.rating)
        .slice(0, position === "GR" ? 1 : formation[position]).map((p) => p.id),
    );
    setLineup(chosen, { DEF: formation.DEF, MED: formation.MED, AV: formation.AV });
  };
  const toggle = (id: number) => {
    if ((state.suspensions?.[id] ?? 0) > 0) return;
    if (activeLineup.includes(id)) setLineup(activeLineup.filter((x) => x !== id));
    else {
      const player = state.players[id];
      if (!player || counts[player.position] >= (player.position === "GR" ? 1 : selectedFormation[player.position]) || activeLineup.length >= 11) return;
      setLineup([...activeLineup, id]);
    }
  };
  const pitchRows: { position: Position; slots: number; label: string }[] = [
    { position: "AV", slots: selectedFormation.AV, label: "Avançados" },
    { position: "MED", slots: selectedFormation.MED, label: "Médios" },
    { position: "DEF", slots: selectedFormation.DEF, label: "Defesas" },
    { position: "GR", slots: 1, label: "Guarda-redes" },
  ];
  return (
    <div className="space-y-4">
      <div className={card}>
      <div className="grid items-stretch gap-3 lg:grid-cols-2">
      <section aria-label="Representação visual da formação" className="flex min-w-0 flex-col rounded-lg border border-border/70 bg-background/30 p-2">
        <div className="flex min-h-[300px] flex-1 overflow-hidden rounded-xl border-2 border-emerald-700/70 bg-emerald-800 p-2 shadow-inner">
          <div className="relative flex min-h-[284px] flex-1 flex-col justify-between overflow-hidden rounded-md border border-white/35 bg-[linear-gradient(180deg,rgba(255,255,255,0.07),rgba(255,255,255,0.015))] py-2">
            <div className="pointer-events-none absolute inset-x-0 top-1/2 border-t border-white/30" />
            <div className="pointer-events-none absolute left-1/2 top-1/2 h-14 w-14 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/30" />
            <div className="pointer-events-none absolute inset-x-[28%] top-0 h-5 border-x border-b border-white/25" />
            <div className="pointer-events-none absolute inset-x-[28%] bottom-0 h-5 border-x border-t border-white/25" />
            {pitchRows.map((row) => {
              const chosen = squad.filter((p) => p.position === row.position && activeLineup.includes(p.id)).slice(0, row.slots);
              return (
                <div key={row.position} className="relative z-10 flex min-h-10 items-center justify-center gap-1 sm:gap-2" aria-label={row.label + ": " + chosen.length + " de " + row.slots}>
                  {Array.from({ length: row.slots }, (_, index) => {
                    const player = chosen[index];
                    return <div key={row.position + "-" + (player?.id ?? index)} className="flex min-w-0 flex-1 flex-col items-center justify-center gap-0.5">
                      <span className={"flex h-7 w-7 items-center justify-center rounded-full border-2 text-[10px] font-black shadow-md sm:h-8 sm:w-8 " + (player ? (player.position === "GR" ? "border-orange-200 bg-orange-500 text-white" : player.position === "DEF" ? "border-blue-200 bg-blue-600 text-white" : player.position === "MED" ? "border-green-200 bg-green-600 text-white" : "border-red-200 bg-red-600 text-white") : "border-dashed border-white/55 bg-black/15 text-white/60")}>{player ? player.position : "＋"}</span>
                      <span className="max-w-full truncate text-[9px] font-semibold text-white drop-shadow sm:text-[10px]">{player ? player.name.trim().split(/\s+/).slice(-1)[0] : "Vazio"}</span>
                    </div>;
                  })}
                </div>
              );
            })}
          </div>
        </div>
      </section>
      <section className="min-w-0 rounded-lg border border-border/70 bg-background/20 p-3">
        <div className="mb-2 text-sm font-semibold">Formação táctica</div>
        <div className="flex flex-col gap-2">
          {formations.map((group) => (
            <div key={group.name} className={"rounded-lg border p-2.5 " + group.containerClass}>
              <div className={"mb-2 text-xs font-semibold uppercase tracking-wide " + group.labelClass}>{group.name}</div>
              <div className="flex flex-wrap gap-2">
                {group.formations.map((formation) => {
                  const selected = selectedFormation.DEF === formation.DEF && selectedFormation.MED === formation.MED && selectedFormation.AV === formation.AV;
                  return <button key={formation.name} type="button" aria-pressed={selected} className={selected ? btn : "rounded-md border px-3 py-1.5 text-sm font-medium transition-colors " + group.buttonClass} onClick={() => chooseFormation(formation)}>{formation.name}</button>;
                })}
              </div>
            </div>
          ))}
        </div>
      </section>
      </div>
      </div>
      <div className={card}>
      {suspended.length > 0 && <div className="mb-3 rounded-md border border-red-500/50 bg-red-500/10 px-3 py-2 text-sm font-medium text-red-800 dark:text-red-200">🟥 Suspensos para o próximo jogo: <b>{suspended.map((p) => p.name).join(", ")}</b></div>}
      <div className="space-y-3">
        {(["GR", "DEF", "MED", "AV"] as const).map((position) => {
          const players = squad.filter((p) => p.position === position);
          const label = position === "GR" ? "Guarda-redes" : position === "DEF" ? "Defesas" : position === "MED" ? "Médios" : "Avançados";
          return (
            <div key={position} className="rounded-lg border border-border/70 bg-background/20 p-2.5">
              <div className="mb-1.5 flex items-center justify-between px-1 text-sm font-semibold"><span>{label}</span><span className="text-xs font-normal text-muted-foreground">{players.length}</span></div>
              <PlayerTable players={players} highlight={activeLineup} disabledIds={disabledIds} onPlayerClick={onPlayerClick} onClick={toggle} action={(p) => {
                const yellows = state.yellowCards?.[p.id] ?? 0;
                const isSuspended = (state.suspensions?.[p.id] ?? 0) > 0;
                const isStarter = activeLineup.includes(p.id);
                return <span className="inline-flex items-center gap-1.5">
                  {yellows > 0 && <span className="whitespace-nowrap rounded bg-yellow-500/15 px-1.5 py-0.5 font-mono-num text-[10px] font-bold text-yellow-800 dark:text-yellow-200">🟨 {yellows}/5</span>}
                  <span className={"whitespace-nowrap rounded px-1.5 py-0.5 text-[10px] font-extrabold " + (isSuspended ? "bg-red-600 text-white" : isStarter ? "bg-emerald-700 text-white dark:bg-emerald-500 dark:text-emerald-950" : "bg-slate-200 text-slate-800 dark:bg-slate-700 dark:text-slate-100")}>{isSuspended ? "SUSPENSO" : isStarter ? "TITULAR" : "SUPLENTE"}</span>
                </span>;
              }} />
            </div>
          );
        })}
      </div>
      </div>
    </div>
  );
}

function PlayerTable({
  players, highlight = [], onClick, action, disabledIds = [], redCardIds = [], onPlayerClick, hideValue = false,
}: {
  players: Player[];
  highlight?: number[];
  onClick?: (id: number) => void;
  action?: (p: Player) => React.ReactNode;
  disabledIds?: number[];
  redCardIds?: number[];
  onPlayerClick?: (id: number) => void;
  hideValue?: boolean;
}) {
  const disabled = new Set(disabledIds ?? []);
  const sentOff = new Set(redCardIds);
  return (
    <table className="w-full table-fixed text-sm">
      <colgroup><col className={hideValue ? "w-[10%]" : "w-[5%]"} /><col className={hideValue ? "w-[40%]" : "w-[31%]"} /><col className="w-[8%]" /><col className="w-[8%]" />{!hideValue && <col className="w-[18%]" />}<col className={hideValue ? "w-[34%]" : "w-[30%]"} /></colgroup>
      <thead className="text-left text-xs text-muted-foreground"><tr><th className="py-1">Pos</th><th>Nome</th><th>Nac.</th><th className="text-left">Rating</th>{!hideValue && <th className="text-right">Valor</th>}<th /></tr></thead>
      <tbody>
        {players.map((p) => {
          const isDisabled = disabled.has(p.id);
          const isStarter = highlight.includes(p.id);
          const isSentOff = sentOff.has(p.id);
          return <tr key={p.id} role={onClick ? "button" : undefined} tabIndex={onClick && !isDisabled ? 0 : undefined} aria-pressed={onClick ? isStarter : undefined} aria-disabled={onClick ? isDisabled : undefined}
            aria-label={onClick ? p.name + ", " + (isSentOff ? "expulso" : isDisabled ? "indisponível" : isStarter ? "titular; activar para retirar do onze" : "suplente; activar para incluir no onze") : undefined}
            onClick={() => { if (!isDisabled) onClick?.(p.id); }}
            onKeyDown={(event) => { if (event.target !== event.currentTarget || isDisabled) return; if (event.key === "Enter" || event.key === " ") { event.preventDefault(); onClick?.(p.id); } }}
            className={"border-t border-border " + (onClick && !isDisabled ? "cursor-pointer outline-none transition-colors hover:bg-accent focus-visible:bg-accent focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary " : "") + (isSentOff ? "bg-red-500/15 text-red-800 dark:text-red-200" : isDisabled ? "cursor-not-allowed bg-red-500/5 text-muted-foreground" : isStarter ? "bg-emerald-500/10" : "bg-transparent")}>
            <td className="py-2 px-2 font-mono-num text-xs text-muted-foreground">{p.position}</td><td className="truncate pl-2 font-semibold">{p.name}</td><td><Flag code={p.nationality} /></td><td className="text-left font-mono-num">{p.rating}</td>{!hideValue && <td className="text-right font-mono-num text-xs text-muted-foreground">{formatMoney(p.transferValue)}</td>}
            <td className="pl-1 text-right text-xs"><div className="flex flex-wrap items-center justify-end gap-1">{action?.(p)}{onPlayerClick && <button type="button" className="rounded-md border border-border bg-card px-1.5 py-1 font-bold text-foreground hover:border-primary hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary" title={"Ver ficha de " + p.name} aria-label={"Ver ficha de " + p.name} onClick={(event) => { event.stopPropagation(); onPlayerClick(p.id); }}>ⓘ</button>}</div></td>
          </tr>;
        })}
      </tbody>
    </table>
  );
}

function Match({ state, onPlayerClick }: { state: GameState; onPlayerClick: (playerId: number) => void }) {
  const [stadiumOpen, setStadiumOpen] = useState(false);
  const { startMatch, simulateMatch, substitute, setTacticalIntent, playSecondHalf, finishMatch } = useGame();
  const [outId, setOutId] = useState<number | null>(null);
  const [elapsedMs, setElapsedMs] = useState(0);
  const [flashEvent, setFlashEvent] = useState<string | null>(null);
  const eventsScrollRef = useRef<HTMLDivElement | null>(null);
  const team = userTeam(state);
  const match = state.match;
  const lastMatchEvent = match?.events?.[match.events.length - 1] ?? null;

  useEffect(() => {
    if (!match) {
      setElapsedMs(0);
      return;
    }
    if (match.instantSimulation) {
      setElapsedMs(10000);
      return;
    }
    setElapsedMs(0);
    const started = performance.now();
    const timer = window.setInterval(() => {
      setElapsedMs(Math.min(10000, performance.now() - started));
    }, 100);
    return () => window.clearInterval(timer);
  }, [match?.half, match?.finished, match?.instantSimulation]);



  const shouldFollowEventsRef = useRef(false);
  const previousVisibleEventCountRef = useRef<number | null>(null);

  useEffect(() => {
    const updateFollowState = () => {
      const el = eventsScrollRef.current;
      if (!el) return;
      const bottom = el.getBoundingClientRect().bottom;
      shouldFollowEventsRef.current = bottom <= window.innerHeight + 120 && bottom >= -120;
    };
    updateFollowState();
    window.addEventListener("scroll", updateFollowState, { passive: true });
    window.addEventListener("resize", updateFollowState);
    return () => {
      window.removeEventListener("scroll", updateFollowState);
      window.removeEventListener("resize", updateFollowState);
    };
  }, []);

  useEffect(() => {
    if (!match || !lastMatchEvent) {
      previousVisibleEventCountRef.current = 0;
      return;
    }
    const firstEvents = match.events.filter((e) => e.startsWith("1|"));
    const secondEvents = match.events.filter((e) => e.startsWith("2|"));
    const phaseElapsed = match.instantSimulation ? 10000 : Math.min(10000, elapsedMs);
    const simulatedMinute = match.finished
      ? 46 + Math.floor((phaseElapsed / 10000) * 44)
      : 1 + Math.floor((phaseElapsed / 10000) * 44);
    const visibleCount =
      (match.finished ? firstEvents.length : firstEvents.filter((e) => Number(e.split("|")[1]) <= simulatedMinute).length) +
      (match.finished ? secondEvents.filter((e) => Number(e.split("|")[1]) <= simulatedMinute).length : 0);

    const previousCount = previousVisibleEventCountRef.current;
    previousVisibleEventCountRef.current = visibleCount;
    if (previousCount !== null && visibleCount > previousCount && shouldFollowEventsRef.current) {
      eventsScrollRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
    }
  }, [match?.events.length, match?.half, match?.finished, elapsedMs, lastMatchEvent]);

  const flashedEventRef = useRef<string | null>(null);

  // O jogo já tem todos os eventos simulados no início; o flash dispara
  // apenas no instante em que um golo ou cartão vermelho fica visível.
  useEffect(() => {
    flashedEventRef.current = null;
    setFlashEvent(null);
  }, [match?.half]);

  useEffect(() => {
    if (!match || !lastMatchEvent) return;

    const firstEvents = match.events.filter((e) => e.startsWith("1|"));
    const secondEvents = match.events.filter((e) => e.startsWith("2|"));
    const phaseElapsed = match.instantSimulation ? 10000 : Math.min(10000, elapsedMs);
    const simulatedMinute = match.finished
      ? 46 + Math.floor((phaseElapsed / 10000) * 44)
      : 1 + Math.floor((phaseElapsed / 10000) * 44);

    const visibleFirst = match.finished
      ? firstEvents
      : firstEvents.filter((e) => Number(e.split("|")[1]) <= simulatedMinute);
    const visibleSecond = match.finished
      ? secondEvents.filter((e) => Number(e.split("|")[1]) <= simulatedMinute)
      : [];
    const visibleEvents = [...visibleFirst, ...visibleSecond];

    const event = visibleEvents[visibleEvents.length - 1] ?? null;

    if (!event || flashedEventRef.current === event) return;

    const kind = event.split("|")[3];
    if (kind !== "G" && kind !== "R") return;

    flashedEventRef.current = event;
    setFlashEvent(event);
    const timer = window.setTimeout(() => setFlashEvent(null), 750);
    return () => window.clearTimeout(timer);
  }, [match, match?.events, elapsedMs, lastMatchEvent]);

  const fixture = userFixture(state);
  const cupTie = userCupTie(state);
  const cupPending = Boolean(
    cupTie &&
    fixture &&
    fixture.homeGoals !== null &&
    fixture.awayGoals !== null,
  );

  if (!match) {
    if (!fixture) return <div className={card}>Sem jogo nesta jornada.</div>;
    const isCup = cupPending;
    const home = state.teams[isCup ? cupTie!.homeId : fixture.homeId] as Team;
    const away = state.teams[isCup ? cupTie!.awayId : fixture.awayId] as Team;
    const homeDb = loadDatabase().find((t) => t.id === home.id);
    const homeStadiumImage = home.stadiumImage?.trim() || homeDb?.stadiumImage?.trim() || "";
    const availableCount = team.lineup.filter((id) => (state.suspensions?.[id] ?? 0) <= 0).length;
    const ok = availableCount === 11;
    return (
      <div className="relative isolate overflow-hidden rounded-2xl border border-white/15 bg-[#10251B] p-3 text-center shadow-2xl sm:p-5 lg:p-7">
        <div className="relative z-10 -mx-3 -mt-3 px-3 pt-3 sm:-mx-5 sm:-mt-5 sm:px-5 sm:pt-5 lg:-mx-7 lg:-mt-7 lg:px-7 lg:pt-7">
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background: `linear-gradient(90deg, ${home.primaryColor} 0%, ${home.primaryColor} 18%, #10251B 50%, ${away.primaryColor} 82%, ${away.primaryColor} 100%)`,
            }}
            aria-hidden="true"
          />
          <div className="relative"> 
          <div className="mx-auto flex flex-col items-center gap-1 text-white/65">
            <MatchStadium team={home} imageSrc={stadiumImageSrc({ ...home, stadiumImage: homeStadiumImage })} onClick={() => setStadiumOpen(true)} showBackdrop={false} />
            <div className="text-[10px] font-black uppercase tracking-[0.2em] text-white/45">
              {isCup ? `Taça · ${state.cup.rounds[state.cup.currentRound]?.name ?? "Eliminatória"}` : `Jornada ${state.round}`}
            </div>
          </div>
          {isCup && <div className="mt-2 text-xs text-white/55">O teu jogo da Liga já terminou. Agora é a tua vez na Taça.</div>}

          {stadiumOpen && (
            <StadiumModal
              team={{ ...home, stadiumImage: homeStadiumImage }}
              onClose={() => setStadiumOpen(false)}
            />
          )}

          <div className="mx-auto my-6 grid max-w-4xl grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-2 sm:my-8 sm:gap-6">
            <div className="flex min-w-0 justify-end">
              <MatchTeam team={home} side="home" size={68} />
            </div>
            <div className="flex flex-col items-center gap-1">
              <span className="font-club-name text-xl font-black italic text-white/35 sm:text-3xl">VS</span>
              <span className="h-7 w-px bg-gradient-to-b from-transparent via-white/25 to-transparent" />
            </div>
            <div className="flex min-w-0 justify-start">
              <MatchTeam team={away} side="away" size={68} />
            </div>
          </div>
          </div>
        </div>

        <StartingLineups home={home} away={away} state={state} onPlayerClick={onPlayerClick} gradient={`linear-gradient(90deg, ${home.primaryColor} 0%, ${home.primaryColor} 18%, #10251B 50%, ${away.primaryColor} 82%, ${away.primaryColor} 100%)`} />

        <div className="relative z-10">
          {!ok && <p className="mb-3 mt-4 rounded-lg border border-red-400/30 bg-red-500/10 px-3 py-2 text-sm text-red-200">Precisas de 11 jogadores disponíveis no onze. Jogadores expulsos ficam fora do próximo jogo, seja Liga ou Taça.</p>}
          <div className="mt-6 flex flex-wrap justify-center gap-2.5">
            <button className="min-w-40 rounded-lg bg-[#E2D52B] px-6 py-3 text-sm font-black text-[#17251A] shadow-lg transition-transform hover:-translate-y-0.5 hover:bg-[#F0E34A] hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-40" disabled={!ok} onClick={startMatch}>Jogar jogo</button>
            <button className="min-w-36 rounded-lg border border-white/20 bg-white/5 px-5 py-3 text-sm font-semibold text-white/85 shadow-sm backdrop-blur-sm transition-colors hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-40" disabled={!ok} onClick={simulateMatch}>Simular jogo</button>
          </div>
        </div>
      </div>
    );
  }

  const home = state.teams[match.homeId] as Team;
  const away = state.teams[match.awayId] as Team;
  const sentOffIds = new Set(match.redCardIds ?? []);
  const starters = sortSquad(getPlayers(match.userLineup.filter((id) => !sentOffIds.has(id)), state.players));
  const bench = sortSquad(
    getPlayers(team.playerIds.filter((id) => !match.userLineup.includes(id)), state.players),
  );
  const currentShape = starters.reduce((counts, player) => {
    const id = player.id;
    const position = state.players[id]?.position;
    if (position === "DEF" || position === "MED" || position === "AV") counts[position] += 1;
    return counts;
  }, { DEF: 0, MED: 0, AV: 0 });

  const parseEvent = (event: string) => {
    const [half, minute, teamId, ...rest] = event.split("|");
    return {
      half,
      minute: Number(minute) || 0,
      teamId: Number(teamId),
      kind: rest[0] === "G" || rest[0] === "Y" || rest[0] === "R" || rest[0] === "2Y" || rest[0] === "S" ? rest[0] : "G",
      text: (rest[0] === "G" || rest[0] === "Y" || rest[0] === "R" || rest[0] === "2Y" || rest[0] === "S") ? rest.slice(1).join("|") : rest.join("|"),
    };
  };

  const firstEvents = match.events.filter((e) => e.startsWith("1|"));
  const secondEvents = match.events.filter((e) => e.startsWith("2|"));
  const phaseElapsed = match.instantSimulation ? 10000 : Math.min(10000, elapsedMs);
  const phaseComplete = phaseElapsed >= 10000;
  const simulatedMinute = match.finished
    ? 46 + Math.floor((phaseElapsed / 10000) * 44)
    : 1 + Math.floor((phaseElapsed / 10000) * 44);
  const visibleFirst = match.finished
    ? firstEvents
    : firstEvents.filter((e) => Number(e.split("|")[1]) <= simulatedMinute);
  const visibleSecond = match.finished
    ? secondEvents.filter((e) => Number(e.split("|")[1]) <= simulatedMinute)
    : [];
  const visibleEvents = [...visibleFirst, ...visibleSecond];

  const lastVisibleEvent = visibleEvents[visibleEvents.length - 1] ?? null;

  const shownScore = visibleEvents.reduce(
    (score, event) => {
      const parsed = parseEvent(event);
      if (parsed.kind === "G") {
        if (parsed.teamId === home.id) score.home += 1;
        if (parsed.teamId === away.id) score.away += 1;
      }
      return score;
    },
    { home: 0, away: 0 },
  );

  const cupUserWon =
    match.competition === "cup" &&
    match.finished &&
    phaseComplete &&
    (match.cupPenaltyWinnerId === state.userTeamId
      ? true
      : match.cupPenaltyWinnerId !== undefined
        ? false
        : match.homeGoals > match.awayGoals
          ? match.homeId === state.userTeamId
          : match.awayId === state.userTeamId);
  const cupUserLost = match.competition === "cup" && match.finished && phaseComplete && !cupUserWon;
  const cupOutcomeClass = cupUserWon
    ? "text-green-600 dark:text-green-400"
    : cupUserLost
      ? "text-red-600 dark:text-red-400"
      : "";

  const currentMinute = phaseComplete
    ? (match.finished ? 90 : 45)
    : simulatedMinute;

  const halftime = phaseComplete && !match.finished;
  const substitutionsLeft = Math.max(0, GAME_CONFIG.maxSubstitutions - match.subsUsed);
  const tacticalValue = match.tacticalIntent ?? 0;
  const tacticalLabel = tacticalValue >= 35 ? "Muito ofensiva" : tacticalValue > 0 ? "Ofensiva" : tacticalValue <= -35 ? "Muito defensiva" : tacticalValue < 0 ? "Defensiva" : "Equilibrada";
  const timeline = (
    <div ref={eventsScrollRef} className="rounded-xl border border-border bg-background/70 p-3 sm:p-4">
      <div className="mb-3 flex items-center justify-between gap-2">
        <h3 className="text-sm font-bold tracking-wide">CRONOLOGIA DA PARTIDA</h3>
        <span className="text-xs text-muted-foreground">{visibleEvents.length} acontecimento{visibleEvents.length === 1 ? "" : "s"}</span>
      </div>
      {visibleEvents.length ? (
        <ol className="space-y-2">
          {visibleEvents.map((event, i) => {
            const parsed = parseEvent(event);
            const isPenalty = parsed.half === "P";
            const isHome = parsed.teamId === home.id;
            const eventStyle = parsed.kind === "G"
              ? "border-emerald-500/30 bg-emerald-500/10"
              : parsed.kind === "R"
                ? "border-red-500/40 bg-red-500/10"
                : parsed.kind === "2Y"
                  ? "border-amber-500/40 bg-amber-500/10"
                  : parsed.kind === "Y"
                    ? "border-yellow-500/30 bg-yellow-500/5"
                    : "border-border bg-card";
            const eventIcon = isPenalty ? "🥅" : parsed.kind === "G" ? "⚽" : parsed.kind === "R" ? "🟥" : parsed.kind === "2Y" ? "🟨🟥" : parsed.kind === "Y" ? "🟨" : "🔄";
            const eventText = isPenalty ? parsed.text : parsed.kind === "S"
              ? (() => { const [outName, inName] = parsed.text.split("|"); return outName + "  →  " + inName; })()
              : parsed.text.replace(/^[^:]+:\s*/, "");
            return (
              <li key={event + "-" + i} className={"flex items-center gap-3 rounded-lg border px-3 py-2.5 " + eventStyle}>
                <span className="w-7 shrink-0 text-center text-lg" aria-hidden="true">{eventIcon}</span>
                <span className="w-10 shrink-0 rounded-md bg-background/80 px-1.5 py-1 text-center font-mono-num text-xs font-bold text-muted-foreground">
                  {isPenalty ? "PEN" : parsed.minute + "'"}
                </span>
                <span className={"min-w-0 flex-1 text-sm " + (parsed.kind === "G" || parsed.kind === "R" || parsed.kind === "2Y" ? "font-bold" : "font-medium")}>
                  {eventText}
                  {parsed.kind === "S" && <span className="ml-2 text-xs font-semibold text-muted-foreground">SUBSTITUIÇÃO</span>}
                </span>
                <span className="hidden shrink-0 text-[10px] font-semibold uppercase tracking-wide text-muted-foreground sm:inline">{isPenalty ? "Taça" : isHome ? "Casa" : "Fora"}</span>
              </li>
            );
          })}
        </ol>
      ) : (
        <div className="rounded-lg border border-dashed border-border px-3 py-8 text-center text-sm text-muted-foreground">
          {phaseComplete ? "Não houve acontecimentos na primeira parte." : "O jogo começou. À medida que a partida avança, os acontecimentos aparecem aqui."}
        </div>
      )}
    </div>
  );

  const scoreboard = (
    <div
      className="rounded-2xl border border-white/20 px-4 py-5 text-center text-white shadow-lg sm:px-6 sm:py-7"
      style={{
        background: `linear-gradient(90deg, ${home.primaryColor} 0%, ${home.primaryColor} 18%, #10251B 50%, ${away.primaryColor} 82%, ${away.primaryColor} 100%)`,
        textShadow: "0 1px 4px rgba(0,0,0,0.9), 0 0 9px rgba(0,0,0,0.5)",
      }}
    >
      <div className="mb-4 flex flex-wrap items-center justify-center gap-2">
        <span className="rounded-full border border-white/15 bg-black/20 px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
          {match.competition === "cup" ? "🏆 Taça" : "Liga"} · {match.competition === "cup" ? state.cup.rounds[state.cup.currentRound]?.name ?? "Eliminatória" : "Jornada " + state.round}
        </span>
        <span className={"rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider " + (halftime ? "bg-amber-500/15 text-amber-700 dark:text-amber-300" : match.finished && phaseComplete ? "bg-black/20 text-white/80" : "bg-emerald-500/20 text-white")}>
          {match.finished ? phaseComplete ? "Final" : "2.ª parte" : halftime ? "Intervalo" : "Em jogo · 1.ª parte"}
        </span>
      </div>
      <div className="mb-5 flex items-center justify-center gap-3 sm:gap-6">
        <div className="min-w-0 flex-1 text-right">{halftime ? <div className="flex justify-end"><TeamBadge team={home} size={60} /></div> : <MatchTeam team={home} side="home" />}</div>
        <div className="flex shrink-0 flex-col items-center">
          <div className={"font-mono-num text-5xl font-black leading-none tracking-tight sm:text-6xl " + cupOutcomeClass + (flashEvent && lastVisibleEvent === flashEvent && parseEvent(flashEvent).kind === "G" ? " animate-pulse" : "")}>
            {shownScore.home}<span className="mx-1.5 text-white/55">:</span>{shownScore.away}
          </div>
          <div className="mt-2 text-[10px] font-bold uppercase tracking-[0.2em] text-white/65">Resultado</div>
        </div>
        <div className="min-w-0 flex-1 text-left">{halftime ? <div className="flex justify-start"><TeamBadge team={away} size={60} /></div> : <MatchTeam team={away} side="away" />}</div>
      </div>
      <div className="mx-auto flex max-w-md items-center justify-center gap-3 rounded-xl border border-white/10 bg-black/20 px-4 py-3">
        <div className="text-left">
          <div className="font-mono-num text-3xl font-black leading-none">{halftime ? "HT" : match.finished && phaseComplete ? "90′" : currentMinute + "′"}</div>
          <div className="mt-1 text-[10px] font-bold uppercase tracking-wider text-white/65">{halftime ? "Descanso" : match.finished && phaseComplete ? "Apito final" : "Minuto de jogo"}</div>
        </div>
        <div className="h-9 w-px bg-white/25" />
        <div className="min-w-0 flex-1 text-left">
          <div className="mb-1 flex justify-between text-[10px] font-medium text-white/65"><span>1.ª parte</span><span>2.ª parte</span></div>
          <div className="h-2 overflow-hidden rounded-full bg-white/15">
            <div className="h-full rounded-full bg-primary transition-all duration-300" style={{ width: Math.max(0, Math.min(100, currentMinute / 90 * 100)) + "%" }} />
          </div>
          <div className="mt-1 text-[10px] text-white/65">{halftime ? "Primeira parte concluída" : match.finished && phaseComplete ? "Partida concluída" : Math.round(phaseElapsed / 10000 * 100) + "% desta parte"}</div>
        </div>
      </div>
      {flashEvent && parseEvent(flashEvent).kind === "G" && (
        <div className="mt-3 rounded-lg bg-emerald-500/15 px-3 py-2 text-sm font-black text-emerald-600 dark:text-emerald-400">
          ⚽ GOLO · {parseEvent(flashEvent).text.replace(/^[^:]+:\s*/, "")}
        </div>
      )}
    </div>
  );

  const tacticalPanel = (
    <section className="rounded-xl border border-border bg-background/70 p-3 sm:p-4">
      <div className="mb-3 flex items-start justify-between gap-3">
        <div>
          <h3 className="text-sm font-bold">ORIENTAÇÃO TÁCTICA</h3>
        </div>
        <span className={"shrink-0 rounded-lg px-2.5 py-1.5 text-xs font-black " + (tacticalValue > 0 ? "bg-orange-500/15 text-orange-700 dark:text-orange-300" : tacticalValue < 0 ? "bg-sky-500/15 text-sky-700 dark:text-sky-300" : "bg-muted text-muted-foreground")}>
          {tacticalLabel} · {tacticalValue > 0 ? "+" : ""}{tacticalValue}%
        </span>
      </div>
      <input type="range" min="-100" max="100" step="5" value={tacticalValue} onChange={(event) => setTacticalIntent(Number(event.target.value))} className="w-full accent-primary" aria-label="Orientação táctica, de defensiva a ofensiva" />
      <div className="mt-1 flex justify-between text-[10px] font-semibold text-muted-foreground"><span>−100% Defensiva</span><span>Equilibrada</span><span>Ofensiva +100%</span></div>
      <div className="mt-3 grid grid-cols-3 gap-2 rounded-lg bg-muted/60 p-2 text-center">
        <div><div className="text-lg font-black">{currentShape.DEF}</div><div className="text-[10px] font-semibold text-muted-foreground">DEF</div></div>
        <div><div className="text-lg font-black">{currentShape.MED}</div><div className="text-[10px] font-semibold text-muted-foreground">MED</div></div>
        <div><div className="text-lg font-black">{currentShape.AV}</div><div className="text-[10px] font-semibold text-muted-foreground">AV</div></div>
      </div>
    </section>
  );

  const substitutionPanel = (
    <section className="rounded-xl border border-border bg-background/70 p-3 sm:p-4">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-sm font-bold">GESTÃO DO ONZE</h3>
        </div>
        <div className="rounded-lg bg-primary/10 px-3 py-2 text-right">
          <div className="font-mono-num text-xl font-black text-primary">{substitutionsLeft}</div>
          <div className="text-[9px] font-bold uppercase tracking-wider text-primary">disponíveis</div>
        </div>
      </div>
      <div className="mb-3 flex items-center gap-2">
        <span className={"flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-black " + (!outId ? "bg-primary text-primary-foreground" : "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300")}>1</span>
        <div className="min-w-0 flex-1"><div className="text-sm font-bold">Escolhe quem sai</div><div className="text-xs text-muted-foreground">{outId ? state.players[outId]?.name + " seleccionado" : ""}</div></div>
        {outId && <button type="button" className="text-xs font-semibold text-muted-foreground underline underline-offset-2" onClick={() => setOutId(null)}>Limpar</button>}
      </div>
      <div className="max-h-64 overflow-auto rounded-lg border border-border">
        <PlayerTable players={starters} highlight={outId ? [outId] : []} disabledIds={match.redCardIds ?? []} redCardIds={match.redCardIds ?? []} hideValue onPlayerClick={onPlayerClick} onClick={(id) => setOutId(id === outId ? null : id)} action={(player) => (match.redCardIds ?? []).includes(player.id) ? "🟥 Expulso" : outId === player.id ? "✓ Sai" : "Seleccionar"} />
      </div>
      <div className="my-4 border-t border-dashed border-border" />
      <div className="mb-3 flex items-center gap-2">
        <span className={"flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-black " + (outId ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground")}>2</span>
        <div><div className="text-sm font-bold">Escolhe quem entra</div><div className="text-xs text-muted-foreground">{outId ? "Agora selecciona um suplente para substituir " + (state.players[outId]?.name ?? "o jogador") : ""}</div></div>
      </div>
      <div className={"max-h-64 overflow-auto rounded-lg border border-border " + (!outId || substitutionsLeft === 0 ? "opacity-50" : "")}>
        <PlayerTable players={bench} disabledIds={[...(match.redCardIds ?? []), ...(match.unavailablePlayerIds ?? [])]} redCardIds={match.redCardIds ?? []} hideValue onPlayerClick={onPlayerClick} onClick={(id) => {
          if (outId && substitutionsLeft > 0) {
            substitute(outId, id);
            setOutId(null);
          }
        }} action={(player) => (match.redCardIds ?? []).includes(player.id) ? "🟥 Expulso" : (match.unavailablePlayerIds ?? []).includes(player.id) ? "Suspenso" : !outId ? "Aguardar" : substitutionsLeft === 0 ? "Limite" : "Entrar"} />
      </div>
      {substitutionsLeft === 0 && <p className="mt-2 text-xs font-semibold text-amber-700 dark:text-amber-300">Já utilizaste todas as substituições disponíveis.</p>}
    </section>
  );

  return (
    <div className="space-y-4">
      {stadiumOpen && <StadiumModal team={{ ...home, stadiumImage: home.stadiumImage?.trim() || loadDatabase().find((t) => t.id === home.id)?.stadiumImage || "" }} onClose={() => setStadiumOpen(false)} />}
      <div className="relative isolate overflow-visible rounded-xl border border-border bg-card p-3 sm:p-4">
        <MatchStadium team={home} imageSrc={stadiumImageSrc({ ...home, stadiumImage: home.stadiumImage?.trim() || loadDatabase().find((t) => t.id === home.id)?.stadiumImage || "" })} onClick={() => setStadiumOpen(true)} />
      </div>

      {halftime ? (
        <div className="grid items-start gap-4 lg:grid-cols-2">
          <section className="space-y-3 rounded-2xl border border-border bg-muted/20 p-3 sm:p-4">
            {scoreboard}
            {timeline}
          </section>
          <section className="space-y-3 rounded-2xl border-2 border-primary/20 bg-card p-3 shadow-sm sm:p-4">
            {substitutionPanel}
            {tacticalPanel}
            <button className={btn + " w-full justify-center py-3 text-base"} onClick={playSecondHalf}>Confirmar decisões · Jogar 2.ª parte</button>
          </section>
        </div>
      ) : (
        <div className="space-y-3">
          {scoreboard}
          {timeline}
          {match.competition === "cup" && match.finished && phaseComplete && (
            <div className={"rounded-xl px-4 py-3 text-center text-sm font-black " + cupOutcomeClass}>
              {cupUserWon ? match.cupPenaltyWinnerId !== undefined ? "✓ Ganhou nos penáltis" : "✓ Ganhou aos 90′" : match.cupPenaltyWinnerId !== undefined ? "✕ Perdeu nos penáltis" : "✕ Perdeu aos 90′"}
            </div>
          )}
          <div className="rounded-xl border border-border bg-card p-3 text-center">
            {!phaseComplete ? (
              <div className="text-sm text-muted-foreground">A simular a partida… {Math.round(phaseElapsed / 10000 * 100)}%</div>
            ) : match.finished ? (
              <>
                <div className="mb-2 text-sm font-black">⏱️ Resultado final — {shownScore.home}:{shownScore.away}</div>
                <button className={btn} onClick={finishMatch}>Avançar jornada</button>
              </>
            ) : (
              <div className="text-sm text-muted-foreground">A primeira parte terminou. Prepara as decisões para o intervalo.</div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function Standings({ state }: { state: GameState }) {
  const [division, setDivision] = useState(userTeam(state).division || GAME_CONFIG.numberOfDivisions);
  const [viewTeamId, setViewTeamId] = useState<number | null>(null);
  const rows = computeStandings(state.leagues[division] ?? [], divisionTeamIds(state, division));
  const { promotionSpots, relegationSpots, numberOfDivisions } = GAME_CONFIG;
  const reserveCount = Object.values(state.teams).filter((t) => t.division === 0).length;
  const lastDivisionRelegationSpots = Math.min(relegationSpots, reserveCount);
  const userIndex = rows.findIndex((r) => r.teamId === state.userTeamId);
  const userRow = userIndex >= 0 ? rows[userIndex] : null;
  const aboveRow = userIndex > 0 ? rows[userIndex - 1] : null;
  const promotionRow = division > 1 && userIndex >= promotionSpots
    ? rows[promotionSpots - 1]
    : null;
  return (
    <div className="space-y-4">
    <div className={card}>
      <DivisionPicker value={division} onChange={setDivision} />
      <div className="mt-2 grid min-h-[32px] grid-cols-1 gap-2 sm:grid-cols-2">
        {aboveRow && userRow ? (
          <div className="rounded-md border border-border bg-background/50 px-3 py-2 text-xs">
            <span className="text-muted-foreground">Lugar imediatamente acima</span>
            <div className="mt-0.5 font-semibold">{aboveRow.points - userRow.points} {aboveRow.points - userRow.points === 1 ? "ponto" : "pontos"} de diferença</div>
          </div>
        ) : <div aria-hidden="true" className="invisible rounded-md border px-3 py-2 text-xs" />}
        {promotionRow && userRow ? (
          <div className="rounded-md border border-green-500/30 bg-green-500/5 px-3 py-2 text-xs">
            <span className="text-muted-foreground">Próxima posição de promoção</span>
            <div className="mt-0.5 font-semibold text-green-700 dark:text-green-300">{promotionRow.points - userRow.points} {promotionRow.points - userRow.points === 1 ? "ponto" : "pontos"} para alcançar</div>
          </div>
        ) : <div aria-hidden="true" className="invisible rounded-md border px-3 py-2 text-xs" />}
      </div>
      <div className="mt-2 overflow-x-auto">
        <table className="w-full min-w-[420px] text-sm">
          <thead className="text-left text-[11px] text-muted-foreground">
            <tr>
              <th className="w-10 pb-2">#</th>
              <th className="pb-2">Equipa</th>
              <th className="hidden pb-2 text-right sm:table-cell">J</th>
              <th className="hidden pb-2 text-right sm:table-cell">V</th>
              <th className="hidden pb-2 text-right sm:table-cell">E</th>
              <th className="hidden pb-2 text-right sm:table-cell">D</th>
              <th className="pb-2 text-right">GM-GS</th>
              <th className="w-14 pb-2 text-right">Pts</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => {
              const t = state.teams[r.teamId] as Team;
              const isUser = t.id === state.userTeamId;
              const isDivisionOneChampion = division === 1 && i === 0;
              const up = division > 1 && i < promotionSpots;
              const down =
                division < numberOfDivisions
                  ? i >= rows.length - relegationSpots
                  : division === numberOfDivisions && lastDivisionRelegationSpots > 0 && i >= rows.length - lastDivisionRelegationSpots;
              const zoneClass = isDivisionOneChampion
                ? "bg-yellow-500/10"
                : up
                  ? "bg-green-500/10"
                  : down
                    ? "bg-red-500/10"
                    : "";
              return (
                <tr key={r.teamId} className={`border-t border-border/80 ${zoneClass} ${isUser ? "relative bg-primary/15 font-semibold ring-1 ring-inset ring-primary/60" : ""}`}>
                  <td className={`py-3 pl-2 font-mono-num ${isUser ? "text-base font-black text-primary" : isDivisionOneChampion ? "font-bold text-yellow-600 dark:text-yellow-400" : up ? "font-bold text-green-700 dark:text-green-300" : down ? "font-bold text-red-700 dark:text-red-300" : "text-muted-foreground"}`}>
                    {i + 1}{isUser ? <span className="sr-only"> — a tua equipa</span> : null}
                  </td>
                  <td className="py-3 pr-2">
                    <div className="flex min-w-0 items-center gap-1.5">
                      <div className="min-w-0 flex-1">
                        {isUser ? (
                          <TeamIdentityWithFlag team={t} size={22} />
                        ) : (
                          <ClickableTeamIdentityWithFlag team={t} size={22} onClick={() => setViewTeamId(t.id)} title={`Ver plantel de ${t.name}`} />
                        )}
                      </div>
                      {isUser && <span className="shrink-0 rounded bg-primary px-1.5 py-0.5 text-[9px] font-black uppercase tracking-wide text-primary-foreground">Tu</span>}
                    </div>
                  </td>
                  <td className="hidden py-3 text-right font-mono-num sm:table-cell">{r.played}</td>
                  <td className="hidden py-3 text-right font-mono-num sm:table-cell">{r.won}</td>
                  <td className="hidden py-3 text-right font-mono-num sm:table-cell">{r.drawn}</td>
                  <td className="hidden py-3 text-right font-mono-num sm:table-cell">{r.lost}</td>
                  <td className="py-3 text-right font-mono-num text-xs">{r.goalsFor}-{r.goalsAgainst}</td>
                  <td className={`py-3 pr-2 text-right font-mono-num text-base ${isUser ? "font-black text-primary" : "font-bold"}`}>{r.points}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 rounded-md border border-border/70 bg-background/40 px-3 py-2 text-[11px] text-muted-foreground">
        {division === 1 && <span className="inline-flex items-center gap-1.5"><i className="h-2.5 w-2.5 rounded-sm bg-yellow-500" /> Campeão</span>}
        {division > 1 && <span className="inline-flex items-center gap-1.5"><i className="h-2.5 w-2.5 rounded-sm bg-green-500" /> Promoção</span>}
        <span className="inline-flex items-center gap-1.5"><i className="h-2.5 w-2.5 rounded-sm bg-red-500" /> Despromoção</span>
      </div>
      {viewTeamId !== null && state.teams[viewTeamId] && (
        <TeamSquadModal state={state} team={state.teams[viewTeamId] as Team} onClose={() => setViewTeamId(null)} />
      )}
    </div>
    <TopScorers state={state} division={division} />
    </div>
  );
}

function TeamSquadModal({
  state,
  team,
  onClose,
}: {
  state: GameState;
  team: Team;
  onClose: () => void;
}) {
  const squad = sortSquad(getPlayers(team.playerIds, state.players));
  const rating = teamRating(team, state.players);
  const [viewPlayerId, setViewPlayerId] = useState<number | null>(null);

  return createPortal(
    <div
      className="game-modal-backdrop fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/70 p-4"
      role="dialog"
      aria-modal="true"
      aria-label={`Plantel de ${team.name}`}
      onClick={onClose}
    >
      <div
        className="game-modal-panel max-h-[calc(100dvh-2rem)] w-full max-w-2xl overflow-y-auto rounded-xl border border-border bg-card p-4 shadow-2xl sm:p-5"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-3 border-b border-border pb-3">
          <div className="flex min-w-0 items-center gap-3">
            <TeamBadge team={team} size={48} />
            <div className="min-w-0">
              <div className="font-club-name text-2xl leading-none">{team.name}</div>
              <div className="mt-1 text-xs text-muted-foreground">
                {divisionLabel(team.division)} · Rating {rating}
              </div>
            </div>
          </div>
          <button className={btn2} onClick={onClose} aria-label="Fechar">✕</button>
        </div>

        <div className="mt-4 text-sm font-semibold">
          Plantel ({squad.length})
        </div>

        <div className="mt-2 space-y-3">
          {(["GR", "DEF", "MED", "AV"] as const).map((position) => {
            const players = squad.filter((p) => p.position === position);
            if (!players.length) return null;
            const label =
              position === "GR" ? "Guarda-redes" :
              position === "DEF" ? "Defesas" :
              position === "MED" ? "Médios" : "Avançados";

            return (
              <div key={position} className="rounded-lg border border-border/70 bg-background/20 p-2.5">
                <div className="mb-1.5 flex items-center justify-between px-1 text-sm font-semibold">
                  <span>{label}</span>
                  <span className="text-xs font-normal text-muted-foreground">{players.length}</span>
                </div>
                <PlayerTable players={players} onPlayerClick={setViewPlayerId} />
              </div>
            );
          })}
        </div>

        {!squad.length && (
          <div className="py-6 text-center text-sm text-muted-foreground">
            Não há jogadores definidos para este clube.
          </div>
        )}
      </div>
      {viewPlayerId !== null && <PlayerProfileModal state={state} playerId={viewPlayerId} onClose={() => setViewPlayerId(null)} />}
    </div>,
    document.body,
  );
}

function PlayerProfileModal({ state, playerId, onClose }: { state: GameState; playerId: number; onClose: () => void }) {
  const player = state.players[playerId];
  if (!player) return null;
  const records = state.playerSeasonHistory?.[playerId] ?? [];
  const currentTeam = Object.values(state.teams).find((candidate) => candidate.playerIds.includes(playerId));
  const currentGoals = state.scorerStats?.[playerId] ?? { league: 0, cup: 0 };
  const currentClubStats = state.playerClubSeasonStats?.[playerId] ?? {};
  const currentRecords: { season: string; teamId: number | null; teamName: string; appearances: number; goalsLeague: number; goalsCup: number; yellowCards: number; redCards: number; rating: number }[] = Object.entries(currentClubStats).map(([teamId, stats]) => ({
    season: seasonLabel(state.seasonYear),
    teamId: Number(teamId),
    teamName: state.teams[Number(teamId)]?.name ?? "Clube desconhecido",
    appearances: stats.appearances,
    goalsLeague: stats.goalsLeague,
    goalsCup: stats.goalsCup,
    yellowCards: stats.yellowCards ?? 0,
    redCards: stats.redCards ?? 0,
    rating: player.rating,
  }));
  if (!currentRecords.length) currentRecords.push({
    season: seasonLabel(state.seasonYear),
    teamId: currentTeam?.id ?? null,
    teamName: currentTeam?.name ?? "Sem clube",
    appearances: state.appearanceStats?.[playerId] ?? 0,
    goalsLeague: currentGoals.league,
    goalsCup: currentGoals.cup,
    yellowCards: 0,
    redCards: 0,
    rating: player.rating,
  });
  const allRecords = [...records, ...currentRecords].sort((a, b) => {
    const seasonA = Number(a.season.slice(0, 4));
    const seasonB = Number(b.season.slice(0, 4));
    if (seasonA !== seasonB) return seasonA - seasonB;
    const seasonClubIds = [...new Set([...records, ...currentRecords]
      .filter((record) => Number(record.season.slice(0, 4)) === seasonA && record.teamId !== null)
      .map((record) => record.teamId as number))];
    const clubOrder = orderPlayerClubIdsByTransferHistory(state, playerId, seasonA, seasonClubIds);
    return clubOrder.indexOf(a.teamId ?? -1) - clubOrder.indexOf(b.teamId ?? -1);
  });
  const totals = allRecords.reduce((sum, item) => ({
    appearances: sum.appearances + item.appearances,
    goalsLeague: sum.goalsLeague + item.goalsLeague,
    goalsCup: sum.goalsCup + item.goalsCup,
    yellowCards: sum.yellowCards + (item.yellowCards ?? 0),
    redCards: sum.redCards + (item.redCards ?? 0),
  }), { appearances: 0, goalsLeague: 0, goalsCup: 0, yellowCards: 0, redCards: 0 });
  const totalGoals = totals.goalsLeague + totals.goalsCup;
  const currentDivision = currentTeam ? divisionLabel(currentTeam.division) : "Sem clube";

  return createPortal(
    <div className="game-modal-backdrop fixed inset-0 z-[70] flex items-start justify-center overflow-y-auto bg-black/70 p-3 sm:p-4" role="dialog" aria-modal="true" aria-label={`Ficha de ${player.name}`} onClick={onClose}>
      <div className="game-modal-panel max-h-[calc(100dvh-1.5rem)] w-full max-w-2xl overflow-y-auto rounded-xl border border-border bg-card p-4 shadow-2xl sm:max-h-[calc(100dvh-2rem)] sm:p-5" onClick={(event) => event.stopPropagation()}>
        <section
          className="relative -mx-4 -mt-4 mb-5 overflow-hidden rounded-t-xl border-b border-white/15 px-4 py-5 sm:-mx-5 sm:-mt-5 sm:px-5 sm:py-6"
          style={{
            background: currentTeam
              ? `linear-gradient(110deg, ${currentTeam.primaryColor} 0%, ${currentTeam.primaryColor} 38%, ${currentTeam.secondaryColor} 100%)`
              : "linear-gradient(110deg, #26352c 0%, #17251d 100%)",
          }}
        >
          <div className="absolute inset-0 bg-black/20" />
          <div className="relative flex items-start justify-between gap-3 text-white drop-shadow-[0_2px_3px_rgba(0,0,0,0.65)]">
            <div className="flex min-w-0 items-center gap-3">
              <Flag code={player.nationality} size={30} />
              <div className="min-w-0">
                <div className="font-club-name text-2xl font-semibold leading-none tracking-tight sm:text-3xl">{player.name}</div>
                <div className="mt-2 text-sm font-semibold text-white/90">{player.position} <span className="px-1 text-white/50">·</span> Rating {player.rating}</div>
                <div className="mt-1 text-xs text-white/80">{currentTeam ? currentTeam.name : "Jogador sem clube"} <span className="px-1 text-white/50">·</span> {currentDivision}</div>
              </div>
            </div>
            <div className="flex shrink-0 items-start gap-2">
              {currentTeam && <TeamBadge team={currentTeam} size={44} />}
              <button className="rounded-md border border-white/20 bg-black/20 px-3 py-2 text-white hover:bg-black/30" onClick={onClose} aria-label="Fechar">✕</button>
            </div>
          </div>
          <div className="relative mt-4 flex flex-wrap gap-2 text-xs font-semibold text-white">
            <span className="rounded-md border border-white/20 bg-black/20 px-2.5 py-1.5">Valor de mercado · {formatMoney(player.transferValue)}</span>
            <span className="rounded-md border border-white/20 bg-black/20 px-2.5 py-1.5">{currentTeam ? "No plantel" : "Livre"}</span>
          </div>
        </section>

        <section aria-labelledby="player-career-totals">
          <div className="mb-3 flex items-center justify-between gap-2">
            <div>
              <div className="text-[10px] font-black uppercase tracking-[0.16em] text-primary">Carreira</div>
              <h3 id="player-career-totals" className="text-lg font-black">Estatísticas totais</h3>
            </div>
            <span className="text-xs text-muted-foreground">{new Set(allRecords.map((record) => record.season)).size} épocas</span>
          </div>
          <div className="grid grid-cols-4 gap-1.5 sm:gap-2">
            <div className="min-w-0 rounded-lg border border-border bg-background/50 px-1.5 py-2 text-center sm:px-2 sm:py-3"><div className="text-[8px] font-semibold uppercase tracking-tight text-muted-foreground sm:text-[10px]">Presenças</div><div className="mt-1 font-mono-num text-lg font-black sm:text-2xl">{totals.appearances}</div></div>
            <div className="min-w-0 rounded-lg border border-border bg-background/50 px-1.5 py-2 text-center sm:px-2 sm:py-3"><div className="text-[8px] font-semibold uppercase tracking-tight text-muted-foreground sm:text-[10px]">Golos</div><div className="mt-1 font-mono-num text-lg font-black text-emerald-600 dark:text-emerald-400 sm:text-2xl">{totalGoals}</div><div className="text-[8px] text-muted-foreground sm:text-[10px]">{totals.goalsLeague} L · {totals.goalsCup} T</div></div>
            <div className="min-w-0 rounded-lg border border-border bg-background/50 px-1.5 py-2 text-center sm:px-2 sm:py-3"><div className="text-[8px] font-semibold uppercase tracking-tight text-muted-foreground sm:text-[10px]">🟨 Amarelos</div><div className="mt-1 font-mono-num text-lg font-black text-amber-500 sm:text-2xl">{totals.yellowCards}</div></div>
            <div className="min-w-0 rounded-lg border border-border bg-background/50 px-1.5 py-2 text-center sm:px-2 sm:py-3"><div className="text-[8px] font-semibold uppercase tracking-tight text-muted-foreground sm:text-[10px]">🟥 Vermelhos</div><div className="mt-1 font-mono-num text-lg font-black text-red-600 dark:text-red-400 sm:text-2xl">{totals.redCards}</div></div>
          </div>
          <div className="mt-1.5 grid grid-cols-3 gap-1.5 sm:mt-2 sm:gap-2">
            <div className="min-w-0 rounded-lg border border-border bg-background/50 px-2 py-2 text-center sm:py-3"><div className="text-[8px] font-semibold uppercase tracking-tight text-muted-foreground sm:text-[10px]">⚽ Golos/jogo</div><div className="mt-1 font-mono-num text-lg font-black text-emerald-600 dark:text-emerald-400 sm:text-2xl">{totals.appearances ? (totalGoals / totals.appearances).toFixed(2) : "—"}</div></div>
            <div className="min-w-0 rounded-lg border border-border bg-background/50 px-2 py-2 text-center sm:py-3"><div className="text-[8px] font-semibold uppercase tracking-tight text-muted-foreground sm:text-[10px]">🟨 Amarelos/jogo</div><div className="mt-1 font-mono-num text-lg font-black text-amber-500 sm:text-2xl">{totals.appearances ? (totals.yellowCards / totals.appearances).toFixed(2) : "—"}</div></div>
            <div className="min-w-0 rounded-lg border border-border bg-background/50 px-2 py-2 text-center sm:py-3"><div className="text-[8px] font-semibold uppercase tracking-tight text-muted-foreground sm:text-[10px]">🟥 Vermelhos/jogo</div><div className="mt-1 font-mono-num text-lg font-black text-red-600 dark:text-red-400 sm:text-2xl">{totals.appearances ? (totals.redCards / totals.appearances).toFixed(2) : "—"}</div></div>
          </div>
        </section>

        <section className="mt-6" aria-labelledby="player-club-history">
          <div className="mb-3">
            <div className="text-[10px] font-black uppercase tracking-[0.16em] text-primary">Percurso</div>
            <h3 id="player-club-history" className="text-lg font-black">Histórico de carreira</h3>
          </div>
          {allRecords.length ? (
            <div className="overflow-x-auto">
              <div className="min-w-[420px]">
                <div className="grid grid-cols-[minmax(78px,0.8fr)_minmax(150px,2.4fr)_repeat(4,28px)] items-center gap-1 border-b border-border px-0 pb-2 text-xs font-bold text-muted-foreground">
                  <span>Época</span>
                  <span>Clube</span>
                  <span className="text-center">J</span>
                  <span className="text-center">⚽</span>
                  <span className="text-center">🟨</span>
                  <span className="text-center">🟥</span>
                </div>
                <div>
                  {[...allRecords].reverse().map((record, index) => {
                    const club = record.teamId === null ? undefined : state.teams[record.teamId];
                    return (
                      <div key={`${record.season}-${record.teamId ?? "none"}-${index}`} className="grid grid-cols-[minmax(78px,0.8fr)_minmax(150px,2.4fr)_repeat(4,28px)] items-center gap-1 border-b border-border/70 py-2 text-sm">
                        <span className="font-mono-num font-black">{record.season}</span>
                        <span className="flex min-w-0 items-center gap-1.5">
                          <Flag code={club?.country ?? player.nationality} size={17} />
                          {club && <TeamBadge team={club} size={19} />}
                          <span className="min-w-0 truncate">{record.teamName}</span>
                        </span>
                        <span className="text-center font-mono-num font-bold">{record.appearances}</span>
                        <span className="text-center font-mono-num font-bold">{record.goalsLeague + record.goalsCup}</span>
                        <span className="text-center font-mono-num font-bold text-amber-500">{record.yellowCards ?? 0}</span>
                        <span className="text-center font-mono-num font-bold text-red-600 dark:text-red-400">{record.redCards ?? 0}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          ) : <p className="rounded-lg border border-dashed border-border p-4 text-sm text-muted-foreground">Ainda não há épocas concluídas registadas.</p>}
        </section>
      </div>
    </div>,
    document.body,
  );
}
function TopScorers({
  state,
  division,
  stats,
}: {
  state: GameState;
  division: number;
  stats?: Record<number, { league: number; cup: number }>;
}) {
  const [viewPlayerId, setViewPlayerId] = useState<number | null>(null);
  const scorerStats = stats ?? state.scorerStats ?? {};
  const rows = Object.entries(scorerStats)
    .map(([id, goals]) => {
      const player = state.players[Number(id)];
      if (!player) return null;
      const team = Object.values(state.teams).find((t) => t.playerIds.includes(player.id));
      if (!team || team.division !== division) return null;
      return {
        player,
        team,
        league: goals.league ?? 0,
        cup: goals.cup ?? 0,
        total: (goals.league ?? 0) + (goals.cup ?? 0),
      };
    })
    .filter((row): row is NonNullable<typeof row> => Boolean(row) && row.total > 0)
    .sort((a, b) => b.total - a.total || b.league - a.league || b.cup - a.cup || a.player.name.localeCompare(b.player.name, "pt"))
    .slice(0, 10);

  return (
    <section className={card}>
      {rows.length ? (
        <div className="space-y-2">
          {(() => {
            const row = rows[0];
            return (
              <article className="relative flex min-w-0 items-center gap-4 overflow-hidden rounded-xl border border-amber-500/50 bg-gradient-to-r from-amber-500/15 to-amber-500/5 p-4 shadow-sm sm:p-5">
                <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-full border border-amber-300/70 bg-gradient-to-br from-amber-300 to-amber-600 p-0.5 shadow-md sm:h-28 sm:w-28" role="img" aria-label="Chuteira dourada">
                  <img src={`${import.meta.env.BASE_URL}assets/golden-boot.webp`} alt="" className="h-full w-full object-contain" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="mb-1 text-[10px] font-black uppercase tracking-[0.16em] text-amber-700 dark:text-amber-300">Melhor marcador</div>
                  <div className="flex min-w-0 items-center gap-2">
                    <Flag code={row.player.nationality} size={20} />
                    <button type="button" className="truncate text-left text-lg font-black hover:underline sm:text-xl" onClick={() => setViewPlayerId(row.player.id)}>{row.player.name}</button>
                  </div>
                  <div className="mt-1 flex min-w-0 items-center gap-2 text-xs text-muted-foreground">
                    <TeamBadge team={row.team} size={20} />
                    <span className="truncate">{row.team.name}</span>
                    <span>· {row.player.position}</span>
                  </div>
                  <div className="mt-3 flex flex-wrap items-center gap-2 text-xs font-semibold">
                    <span className="rounded-md bg-primary/10 px-2 py-1 text-primary">{row.league} na Liga</span>
                    <span className="rounded-md bg-amber-500/15 px-2 py-1 text-amber-700 dark:text-amber-300">{row.cup} na Taça</span>
                  </div>
                </div>
                <div className="shrink-0 text-right">
                  <div className="font-mono-num text-4xl font-black leading-none text-amber-600 dark:text-amber-300 sm:text-5xl">{row.total}</div>
                  <div className="mt-1 text-[10px] font-bold uppercase tracking-wide text-muted-foreground">Golos</div>
                </div>
              </article>
            );
          })()}
          {rows.slice(1).map((row, index) => (
            <article key={row.player.id} className="flex min-w-0 items-center gap-2 rounded-lg border border-border bg-background/40 px-2.5 py-1.5 sm:gap-3 sm:px-3">
              <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-secondary font-mono-num text-[11px] font-bold text-muted-foreground">{index + 2}</div>
              <div className="flex min-w-0 flex-1 flex-wrap items-center gap-x-2 gap-y-0.5">
                <div className="flex min-w-0 items-center gap-1">
                  <Flag code={row.player.nationality} size={14} />
                  <button type="button" className="truncate text-left text-xs font-bold hover:underline sm:text-sm" onClick={() => setViewPlayerId(row.player.id)}>{row.player.name}</button>
                  <span className="shrink-0 text-[9px] text-muted-foreground sm:text-[10px]">· {row.player.position}</span>
                </div>
                <span className="hidden text-muted-foreground/50 sm:inline">·</span>
                <div className="flex min-w-0 items-center gap-1 text-[10px] text-muted-foreground sm:text-xs">
                  <TeamBadge team={row.team} size={15} />
                  <span className="max-w-[100px] truncate sm:max-w-[150px]">{row.team.name}</span>
                </div>
              </div>
              <div className="hidden shrink-0 items-center gap-2 text-[10px] font-semibold sm:flex">
                <span className="text-primary">{row.league} na Liga</span>
                <span className="text-amber-700 dark:text-amber-300">{row.cup} na Taça</span>
              </div>
              <div className="w-10 shrink-0 text-right">
                <div className="font-mono-num text-lg font-black leading-none">{row.total}</div>
                <div className="mt-0.5 text-[8px] uppercase tracking-wide text-muted-foreground">Golos</div>
              </div>
              <div className="flex shrink-0 flex-col gap-0.5 text-[8px] font-semibold sm:hidden">
                <span className="text-primary">{row.league} Liga</span>
                <span className="text-amber-700 dark:text-amber-300">{row.cup} Taça</span>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="rounded-md border border-dashed border-border px-3 py-5 text-center text-sm text-muted-foreground">Ainda não há golos registados nesta divisão.</div>
      )}
      {viewPlayerId !== null && <PlayerProfileModal state={state} playerId={viewPlayerId} onClose={() => setViewPlayerId(null)} />}
    </section>
  );
}

function DivisionPicker({ value, onChange }: { value: number; onChange: (d: number) => void }) {
  return (
    <div className="grid w-full grid-cols-4 gap-1">
      {Array.from({ length: GAME_CONFIG.numberOfDivisions }, (_, i) => i + 1).map((d) => (
        <button key={d} className={`${d === value ? btn : btn2} w-full px-2`} onClick={() => onChange(d)}>
          Div. {d}
        </button>
      ))}
    </div>
  );
}

function Calendar({ state }: { state: GameState }) {
  const team = userTeam(state);
  const rounds = state.leagues[team.division] ?? [];
  const cupByScheduledRound = new Map<number, { tie: (typeof state.cup.rounds)[number]["ties"][number]; name: string; index: number }>();
  state.cup.rounds.forEach((round, cupIndex) => {
    const scheduledRound = GAME_CONFIG.cupRounds[cupIndex];
    if (scheduledRound === undefined) return;
    const tie = round.ties.find((item) => item.homeId === team.id || item.awayId === team.id);
    if (tie) cupByScheduledRound.set(scheduledRound, { tie, name: round.name, index: cupIndex });
  });
  const entries: Array<
    | { type: "league"; round: number; fixture: NonNullable<(typeof rounds)[number][number]> }
    | { type: "cup"; round: number; tie: (typeof state.cup.rounds)[number]["ties"][number]; name: string; index: number }
  > = [];
  rounds.forEach((fixtures, index) => {
    const fixture = fixtures.find((item) => item.homeId === team.id || item.awayId === team.id);
    if (fixture) entries.push({ type: "league", round: index + 1, fixture });
    const cup = cupByScheduledRound.get(index + 1);
    if (cup) entries.push({ type: "cup", round: index + 1, ...cup });
  });
  const isPlayed = (entry: (typeof entries)[number]) => entry.type === "league"
    ? entry.fixture.homeGoals !== null && entry.fixture.awayGoals !== null
    : entry.tie.homeGoals !== null && entry.tie.awayGoals !== null;
  const getResult = (entry: (typeof entries)[number]): "V" | "E" | "D" | null => {
    if (!isPlayed(entry)) return null;
    if (entry.type === "cup") return entry.tie.winnerId === team.id ? "V" : entry.tie.winnerId === null ? "E" : "D";
    const f = entry.fixture;
    const mine = f.homeId === team.id ? f.homeGoals! : f.awayGoals!;
    const theirs = f.homeId === team.id ? f.awayGoals! : f.homeGoals!;
    return mine > theirs ? "V" : mine === theirs ? "E" : "D";
  };
  const recent = entries.filter(isPlayed).slice(-5).reverse();
  const past = entries.filter(isPlayed);
  const future = entries.filter((entry) => !isPlayed(entry));
  const currentEntry = entries.find((entry) => entry.round === state.round);
  const resultPill = (result: "V" | "E" | "D" | null, compact = false) => {
    if (!result) return <span className={`inline-flex h-6 min-w-6 items-center justify-center rounded-md border border-border px-1 text-[10px] text-muted-foreground ${compact ? "h-5 min-w-5" : ""}`}>—</span>;
    const color = result === "V" ? "bg-green-600" : result === "E" ? "bg-amber-500" : "bg-red-600";
    const label = result === "V" ? "Vitória" : result === "E" ? "Empate" : "Derrota";
    return <span title={label} aria-label={label} className={`inline-flex h-6 min-w-6 items-center justify-center rounded-md px-1.5 text-[11px] font-black text-white ${color} ${compact ? "h-5 min-w-5" : ""}`}>{result}</span>;
  };
  const renderEntry = (entry: (typeof entries)[number], index: number, section: "past" | "future") => {
    const isCurrent = entry.round === state.round;
    const isCup = entry.type === "cup";
    const homeId = isCup ? entry.tie.homeId : entry.fixture.homeId;
    const awayId = isCup ? entry.tie.awayId : entry.fixture.awayId;
    const homeGoals = isCup ? entry.tie.homeGoals : entry.fixture.homeGoals;
    const awayGoals = isCup ? entry.tie.awayGoals : entry.fixture.awayGoals;
    const played = isPlayed(entry);
    const home = state.teams[homeId] as Team;
    const away = state.teams[awayId] as Team;
    const score = played ? `${homeGoals}-${awayGoals}` : "vs";
    const id = entry === currentEntry ? "calendar-current-round" : undefined;
    return (
      <div id={id} key={entry.type + "-" + entry.round + "-" + index} className={"grid grid-cols-[42px_minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-1.5 rounded-lg border p-1.5 sm:grid-cols-[52px_minmax(0,1fr)_auto_minmax(0,1fr)] sm:gap-2 sm:p-2 " + (isCurrent ? "border-primary bg-primary/10 shadow-sm ring-1 ring-primary/30" : "border-border/70 bg-background/30") + (section === "past" ? " opacity-90" : "")}>
        <div className={"flex h-9 items-center justify-center rounded-md text-[10px] font-black uppercase tracking-wide sm:h-10 sm:text-xs " + (isCup ? "bg-amber-500/15 text-amber-600 dark:text-amber-400" : "bg-primary/10 text-primary")} title={isCup ? entry.name : "Jornada " + entry.round}>
          {isCup ? "Taça" : "J" + entry.round}
        </div>
        <div className={"flex min-w-0 items-center gap-1.5 overflow-hidden rounded-md border border-border/60 bg-background/35 py-1 pl-1 pr-2 " + (homeId === team.id ? "ring-1 ring-primary/25" : "")}>
          <div className="flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded bg-black/10 sm:h-9 sm:w-9">
            <div className="-rotate-12"><TeamBadge team={home} size={38} /></div>
          </div>
          <span className="min-w-0 truncate text-[10px] font-semibold sm:text-xs">{home.name}</span>
        </div>
        <div className="flex min-w-[48px] flex-col items-center justify-center gap-1 rounded-md bg-background/65 px-1.5 py-1 sm:min-w-[58px] sm:px-2">
          <span className={"font-mono-num text-sm font-black sm:text-base " + (played ? "text-foreground" : "text-muted-foreground")}>{score}</span>
          {played && resultPill(getResult(entry), true)}
        </div>
        <div className={"flex min-w-0 items-center justify-end gap-1.5 overflow-hidden rounded-md border border-border/60 bg-background/35 py-1 pl-2 pr-1 text-right " + (awayId === team.id ? "ring-1 ring-primary/25" : "")}>
          <span className="min-w-0 truncate text-[10px] font-semibold sm:text-xs">{away.name}</span>
          <div className="flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded bg-black/10 sm:h-9 sm:w-9">
            <div className="rotate-12"><TeamBadge team={away} size={38} /></div>
          </div>
        </div>
      </div>
    );
  };
  return (
    <div className={`${card} w-full`}>
      <div className="flex justify-end">
        <button className={btn2} disabled={!currentEntry} onClick={() => document.getElementById("calendar-current-round")?.scrollIntoView({ behavior: "smooth", block: "center" })}>Ir para jornada atual ↓</button>
      </div>
      {recent.length > 0 && (
        <div className="mt-3 flex flex-wrap items-center gap-2 rounded-md border border-border/70 bg-background/40 px-3 py-2">
          <span className="mr-1 text-[10px] font-bold uppercase tracking-wide text-muted-foreground">Últimos jogos</span>
          <div className="flex items-center gap-1.5">{recent.map((entry, i) => <span key={`recent-${i}`} className="flex items-center gap-1">{resultPill(getResult(entry), true)}<span className="text-[9px] text-muted-foreground">{entry.type === "cup" ? "T" : entry.round}</span></span>)}</div>
        </div>
      )}
      {past.length > 0 && (
        <section className="mt-4">
          <div className="mb-2 flex items-center justify-between"><h3 className="text-[11px] font-bold uppercase tracking-wide text-muted-foreground">Jornadas disputadas</h3><span className="text-[10px] text-muted-foreground">{past.length} jogos</span></div>
          <div className="space-y-2">{past.map((entry, i) => renderEntry(entry, i, "past"))}</div>
        </section>
      )}
      {future.length > 0 && (
        <section className="mt-4">
          <div className="mb-2 flex items-center justify-between"><h3 className="text-[11px] font-bold uppercase tracking-wide text-muted-foreground">Próximas jornadas</h3><span className="text-[10px] text-muted-foreground">{future.length} jogos</span></div>
          <div className="space-y-2">{future.map((entry, i) => renderEntry(entry, past.length + i, "future"))}</div>
        </section>
      )}
    </div>
  );
}

function Transfers({ state, onPlayerClick }: { state: GameState; onPlayerClick: (playerId: number) => void }) {
  const { buy, sell, propose, acceptCounter, rejectCounter } = useGame();
  const [transferAction, setTransferAction] = useState<{ type: "propose" | "buy" | "sell"; playerId: number } | null>(null);
  const [proposalAmount, setProposalAmount] = useState("");
  const [pos, setPos] = useState<Position | "ALL">("ALL");
  const [search, setSearch] = useState("");
  const [minRating, setMinRating] = useState("");
  const [maxValue, setMaxValue] = useState("");
  const [maxPrice, setMaxPrice] = useState(true);
  const [marketSeed] = useState(() => Math.random());
  const [marketPage, setMarketPage] = useState(0);
  const [comparisonPlayerId, setComparisonPlayerId] = useState<number | null>(null);
  const [historySort, setHistorySort] = useState<{ key: "seasonYear" | "round" | "playerName" | "from" | "to" | "amount"; direction: "asc" | "desc" }>({ key: "seasonYear", direction: "desc" });
  useEffect(() => setMarketPage(0), [pos, search, minRating, maxValue, maxPrice]);
  const team = userTeam(state);
  const marketOpen = [1, 2, 3, 4, 10, 11].includes(state.round);
  const proposals = state.transferProposals ?? [];
  const listedForTransfer = state.listedForTransfer ?? [];
  const transferRecords = [...(state.transferHistory ?? [])].sort((a, b) => {
    const fromA = state.teams[a.fromTeamId]?.name ?? "";
    const fromB = state.teams[b.fromTeamId]?.name ?? "";
    const toA = a.toTeamId === null ? "Mercado livre" : state.teams[a.toTeamId]?.name ?? "";
    const toB = b.toTeamId === null ? "Mercado livre" : state.teams[b.toTeamId]?.name ?? "";
    let comparison = 0;
    switch (historySort.key) {
      case "seasonYear": comparison = a.seasonYear - b.seasonYear; break;
      case "round": comparison = a.round - b.round; break;
      case "playerName": comparison = a.playerName.localeCompare(b.playerName, "pt"); break;
      case "from": comparison = fromA.localeCompare(fromB, "pt"); break;
      case "to": comparison = toA.localeCompare(toB, "pt"); break;
      case "amount": comparison = a.amount - b.amount; break;
    }
    return (historySort.direction === "asc" ? 1 : -1) * comparison;
  });
  const mine = sortSquad(getPlayers(team.playerIds, state.players));
  const positionCounts = (["GR", "DEF", "MED", "AV"] as Position[]).map((position) => ({
    position,
    count: mine.filter((player) => player.position === position).length,
  }));

  const market = useMemo(() => {
    const query = search.trim().toLocaleLowerCase("pt");
    const ratingMin = minRating === "" ? null : Number(minRating);
    const valueMax = maxValue === "" ? null : Number(maxValue);
    const filtered = marketPlayers(state)
      .filter(({ player }) => !query || player.name.toLocaleLowerCase("pt").includes(query))
      .filter(({ player }) => pos === "ALL" || player.position === pos)
      .filter(({ player }) => ratingMin === null || player.rating >= ratingMin)
      .filter(({ player }) => valueMax === null || player.transferValue <= valueMax)
      .filter(({ player }) => !maxPrice || player.transferValue <= team.budget);
    const hasExplicitFilter = Boolean(query || pos !== "ALL" || minRating !== "" || maxValue !== "" || !maxPrice);
    if (hasExplicitFilter) {
      return filtered.sort((a, b) =>
        b.player.rating - a.player.rating ||
        a.player.name.localeCompare(b.player.name, "pt"),
      );
    }
    return filtered
      .sort((a, b) => {
        const scoreA = ((a.player.id * 9301 + Math.floor(marketSeed * 100000) * 49297) % 233280);
        const scoreB = ((b.player.id * 9301 + Math.floor(marketSeed * 100000) * 49297) % 233280);
        return scoreA - scoreB;
      })
      .slice(0, 50);
  }, [state, pos, search, minRating, maxValue, maxPrice, team.budget, marketSeed]);

  const pageSize = 10;
  const totalPages = Math.max(1, Math.ceil(market.length / pageSize));
  const currentPage = Math.min(marketPage, totalPages - 1);
  const pagePlayers = market.slice(currentPage * pageSize, (currentPage + 1) * pageSize);
  const comparisonPlayer = comparisonPlayerId === null ? null : state.players[comparisonPlayerId];
  const positionalComparisons = comparisonPlayer
    ? mine.filter((player) => player.position === comparisonPlayer.position).sort((a, b) => b.rating - a.rating)
    : [];
  return (
    <div className="space-y-4">
      {proposals.map((proposal) => {
        const player = state.players[proposal.playerId];
        const seller = state.teams[proposal.sellerTeamId];
        if (!player || !seller || proposal.counterAmount === undefined) return null;
        return (
          <div key={proposal.playerId} className={`${card} flex flex-wrap items-center justify-between gap-3`}>
            <div className="text-sm"><b>{seller.name}</b> contrapõe <b className="text-primary">{formatMoney(proposal.counterAmount)}</b> por {player.name} (proposta inicial: {formatMoney(proposal.amount)})</div>
            <div className="flex gap-2"><button className={btn} onClick={() => acceptCounter(player.id)}>Aceitar</button><button className={btn2} onClick={() => rejectCounter(player.id)}>Recusar</button></div>
          </div>
        );
      })}

      <section className="grid grid-cols-2 gap-2 sm:gap-3" aria-label="Resumo do clube">
        <div className={`${card} flex min-w-0 flex-col justify-center`}>
          <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Orçamento disponível</span>
          <span className="mt-1 truncate font-mono-num text-xl font-black text-green-600 dark:text-green-400 sm:text-2xl">{formatMoney(team.budget)}</span>
        </div>
        <div className={`${card} flex min-w-0 flex-col justify-center`}>
          <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Jogadores no plantel</span>
          <div className="mt-1 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
            <span className="shrink-0 font-mono-num text-xl font-black sm:text-2xl">{mine.length}<span className="ml-1 text-lg font-bold text-muted-foreground sm:text-xl">/ 25</span></span>
            <div className="flex flex-1 flex-wrap justify-end gap-x-2.5 text-right text-[10px] text-muted-foreground">
              {positionCounts.map(({ position, count }) => <span key={position}><b className="text-foreground">{position}</b> {count}</span>)}
            </div>
          </div>
        </div>
      </section>

      <details className={`${card} group overflow-hidden`}>
        <summary className="flex cursor-pointer list-none items-center justify-between gap-3 [&::-webkit-details-marker]:hidden">
          <span className="flex items-center gap-2 font-semibold"><span className="text-muted-foreground transition-transform group-open:rotate-90">›</span>Histórico de transferências</span>
          <span className="rounded-md bg-background/60 px-2 py-1 text-[10px] font-semibold text-muted-foreground">{transferRecords.length} {transferRecords.length === 1 ? "transferência" : "transferências"}</span>
        </summary>
        <div className="mt-3 border-t border-border pt-3">
        {transferRecords.length ? (
          <div className="max-h-80 overflow-auto">
            <table className="w-full min-w-[720px] text-xs">
              <thead className="sticky top-0 z-10 bg-card text-left text-[10px] font-bold uppercase tracking-wide text-muted-foreground">
                <tr>
                  {([
                    ["seasonYear", "Época"], ["round", "Jornada"], ["playerName", "Jogador"],
                    ["from", "Origem"], ["to", "Destino"], ["amount", "Valor"],
                  ] as const).map(([key, label]) => (
                    <th key={key} className={`border-b border-border px-2 py-2 ${key === "amount" ? "text-right" : ""}`}>
                      <button type="button" className="inline-flex items-center gap-1 hover:text-foreground" onClick={() => setHistorySort((current) => ({ key, direction: current.key === key && current.direction === "desc" ? "asc" : "desc" }))}>
                        {label}<span aria-hidden="true">{historySort.key === key ? historySort.direction === "asc" ? "↑" : "↓" : "↕"}</span>
                      </button>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {transferRecords.map((record, index) => {
                  const from = state.teams[record.fromTeamId];
                  const to = record.toTeamId === null ? null : state.teams[record.toTeamId];
                  return (
                    <tr key={`${record.seasonYear}-${record.round}-${record.playerId}-${index}`} className="border-b border-border/60 last:border-0 hover:bg-accent/40">
                      <td className="whitespace-nowrap px-2 py-2 font-mono-num text-muted-foreground">{String(record.seasonYear).slice(-2)}/{String(record.seasonYear + 1).slice(-2)}</td>
                      <td className="px-2 py-2 font-mono-num text-muted-foreground">{record.round}</td>
                      <td className="max-w-40 truncate px-2 py-2 font-semibold" title={record.playerName}>{record.playerName}</td>
                      <td className="px-2 py-2"><span className="flex min-w-0 items-center gap-1.5">{from && <TeamBadge team={from} size={18} />}<span className="truncate">{from?.name ?? "—"}</span></span></td>
                      <td className="px-2 py-2"><span className="flex min-w-0 items-center gap-1.5">{to ? <><TeamBadge team={to} size={18} /><span className="truncate">{to.name}</span></> : <span className="italic text-muted-foreground">Mercado livre</span>}</span></td>
                      <td className="whitespace-nowrap px-2 py-2 text-right font-mono-num font-bold">{formatMoney(record.amount)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : <p className="rounded-lg border border-dashed border-border p-4 text-xs text-muted-foreground">Ainda não há transferências registadas nesta carreira.</p>}
                </div>
      </details>

      <section className={`${card} flex flex-col`} aria-labelledby="transfer-market-title">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 id="transfer-market-title" className="font-semibold">Mercado</h3>
          </div>
          <span className={`rounded-md px-2.5 py-1 text-[10px] font-bold ${marketOpen ? "bg-green-500/10 text-green-600 dark:text-green-400" : "bg-muted text-muted-foreground"}`}>{marketOpen ? "Janela aberta" : "Mercado fechado"}</span>
        </div>
        {!marketOpen && (
          <div className="mb-3 flex items-start gap-2 rounded-lg border border-border bg-background/50 px-3 py-2.5 text-xs text-muted-foreground">
            <span aria-hidden="true">🔒</span>
            <span>Podes continuar a consultar jogadores e aplicar filtros. As operações de compra e apresentação de propostas ficam disponíveis na próxima janela de transferências.</span>
          </div>
        )}
        <div className="mb-3 space-y-2.5">
          <input
            className="w-full rounded-md border border-border bg-background px-3 py-2.5 text-sm"
            placeholder="🔎 Procurar jogador..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <div className="flex flex-wrap items-center gap-1">
            {(["ALL", "GR", "DEF", "MED", "AV"] as const).map((p) => (
              <button key={p} className={pos === p ? btn : btn2} onClick={() => setPos(p)}>
                {p === "ALL" ? "Todos" : p}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-2 border-t border-border/70 pt-2.5">
            <label className="flex items-center gap-1 text-xs text-muted-foreground">
              Rating ≥
              <input type="number" min="0" max="100" className="w-16 rounded-md border border-border bg-background px-2 py-1.5 text-sm text-foreground" value={minRating} onChange={(e) => setMinRating(e.target.value)} />
            </label>
            <label className="flex items-center gap-1 text-xs text-muted-foreground">
              Valor ≤
              <input type="number" min="0" className="w-28 rounded-md border border-border bg-background px-2 py-1.5 text-sm text-foreground" placeholder="€" value={maxValue} onChange={(e) => setMaxValue(e.target.value)} />
            </label>
            <label className="flex items-center gap-1.5 text-xs">
              <input type="checkbox" checked={maxPrice} onChange={(e) => setMaxPrice(e.target.checked)} />
              Só os que posso pagar
            </label>
            <button className={btn2} onClick={() => { setSearch(""); setMinRating(""); setMaxValue(""); setPos("ALL"); setMaxPrice(true); }}>Limpar filtros</button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[860px] table-fixed text-sm">
            <colgroup><col className="w-14" /><col /><col className="w-[88px]" /><col className="w-40" /><col className="w-40" /></colgroup>
            <thead className="text-left text-[10px] font-bold uppercase tracking-wide text-muted-foreground">
              <tr><th className="pb-2">Pos.</th><th className="pb-2 pr-2">Jogador / Clube</th><th className="pb-2 pr-3 text-right">Rating</th><th className="pb-2 pr-3 text-right">Valor</th><th className="pb-2"></th></tr>
            </thead>
            <tbody>
              {pagePlayers.map(({ player, teamId }) => (
                <tr key={player.id} className="border-t border-border">
                  <td className="py-2 pr-2 font-mono-num text-xs">{player.position}</td>
                  <td className="py-2 pr-2">
                    <div className="flex min-w-0 items-center gap-2">
                      <Flag code={player.nationality} size={17} />
                      <button type="button" className="truncate text-left font-semibold hover:underline" onClick={() => onPlayerClick(player.id)}>{player.name}</button>
                    </div>
                    <div className="mt-0.5 flex min-w-0 items-center gap-1.5 pl-6 text-[11px] text-muted-foreground">
                      {teamId ? <><TeamBadge team={state.teams[teamId] as Team} size={15} /><span className="truncate">{state.teams[teamId]?.name}</span></> : "Livre"}
                    </div>
                  </td>
                  <td className="py-2 pr-3 text-right font-mono-num font-bold">{player.rating}</td>
                  <td className="py-2 pr-3 text-right font-mono-num text-xs whitespace-nowrap">{formatMoney(player.transferValue)}</td>
                  <td className="py-2 pl-2">
                    <div className="flex items-center justify-end gap-1 whitespace-nowrap">
                      <button className={comparisonPlayerId === player.id ? btn : btn2} aria-pressed={comparisonPlayerId === player.id} onClick={() => setComparisonPlayerId((current) => current === player.id ? null : player.id)}>Comparar</button>
                      {teamId ? <button className={btn2} disabled={!marketOpen} onClick={() => { setProposalAmount(String(player.transferValue)); setTransferAction({ type: "propose", playerId: player.id }); }}>Propor</button> : <button className={btn2} disabled={!marketOpen} onClick={() => setTransferAction({ type: "buy", playerId: player.id })}>Comprar</button>}
                    </div>
                  </td>
                </tr>
              ))}
              {!pagePlayers.length && <tr><td colSpan={5} className="py-8 text-center text-sm text-muted-foreground">Não foram encontrados jogadores com estes filtros.</td></tr>}
            </tbody>
          </table>
        </div>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3 text-xs">
          <span className="text-muted-foreground">{market.length === 0 ? "Nenhum jogador encontrado" : `A mostrar ${currentPage * pageSize + 1}–${Math.min((currentPage + 1) * pageSize, market.length)} de ${market.length}`}</span>
          <div className="flex items-center gap-1">
            <button className={btn2} disabled={currentPage === 0} onClick={() => setMarketPage((p) => Math.max(0, p - 1))}>Anterior</button>
            <span className="px-2 text-muted-foreground">{currentPage + 1}/{totalPages}</span>
            <button className={btn2} disabled={currentPage >= totalPages - 1} onClick={() => setMarketPage((p) => Math.min(totalPages - 1, p + 1))}>Seguinte</button>
          </div>
        </div>
        {comparisonPlayer && createPortal(
          <div className="game-modal-backdrop fixed inset-0 z-[80] flex items-start justify-center overflow-y-auto bg-black/70 p-4" role="dialog" aria-modal="true" aria-label="Comparação por posição" onClick={() => setComparisonPlayerId(null)}>
          <section className="game-modal-panel mt-8 max-h-[calc(100dvh-4rem)] w-full max-w-xl overflow-y-auto rounded-xl border border-primary/25 bg-card p-3 shadow-2xl sm:p-4" onClick={(event) => event.stopPropagation()}>
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <div>
                <div className="text-[10px] font-bold uppercase tracking-wider text-primary">Comparação de posição · {comparisonPlayer.position}</div>
                <h4 className="font-semibold">{comparisonPlayer.name} <span className="font-normal text-muted-foreground">vs. plantel atual</span></h4>
              </div>
              <button type="button" className={btn2} onClick={() => setComparisonPlayerId(null)}>Fechar</button>
            </div>
            <div className="mb-3 rounded-md border border-primary/20 bg-background/70 p-3">
              <div className="flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="truncate text-sm font-bold">{comparisonPlayer.name}</div>
                  <div className="text-[11px] text-muted-foreground">{comparisonPlayer.position} · {state.teams[marketPlayers(state).find(({ player }) => player.id === comparisonPlayer.id)?.teamId ?? -1]?.name ?? "Jogador livre"}</div>
                </div>
                <div className="text-right">
                  <div className="text-[9px] font-bold uppercase text-muted-foreground">Rating</div>
                  <div className="font-mono-num text-2xl font-black text-primary">{comparisonPlayer.rating}</div>
                </div>
              </div>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-muted"><div className="h-full rounded-full bg-primary" style={{ width: `${Math.max(0, Math.min(100, comparisonPlayer.rating))}%` }} /></div>
            </div>
            <div className="mb-2 flex items-center justify-between text-[10px] font-bold uppercase tracking-wide text-muted-foreground">
              <span>Jogadores do plantel na mesma posição</span><span>{positionalComparisons.length} {positionalComparisons.length === 1 ? "jogador" : "jogadores"}</span>
            </div>
            {positionalComparisons.length ? (
              <div className="space-y-2">
                {positionalComparisons.map((player) => {
                  const difference = comparisonPlayer.rating - player.rating;
                  return (
                    <div key={player.id} className="grid grid-cols-[minmax(0,1fr)_minmax(70px,1fr)_34px_54px] items-center gap-2 text-xs">
                      <button type="button" className="truncate text-left font-medium hover:underline" onClick={() => onPlayerClick(player.id)}>{player.name}</button>
                      <div className="h-1.5 overflow-hidden rounded-full bg-muted"><div className="h-full rounded-full bg-foreground/55" style={{ width: `${Math.max(0, Math.min(100, player.rating))}%` }} /></div>
                      <span className="text-right font-mono-num font-bold">{player.rating}</span>
                      <span className={`text-right font-mono-num text-[10px] font-bold ${difference > 0 ? "text-green-600 dark:text-green-400" : difference < 0 ? "text-red-600 dark:text-red-400" : "text-muted-foreground"}`}>{difference > 0 ? `+${difference}` : difference === 0 ? "＝" : difference}</span>
                    </div>
                  );
                })}
              </div>
            ) : <p className="rounded-md border border-dashed border-border p-3 text-xs text-muted-foreground">Não tens jogadores do plantel nesta posição.</p>}
          </section>
          </div>,
          document.body,
        )}
      </section>

      {transferAction && (() => {
        const player = state.players[transferAction.playerId];
        if (!player) return null;
        const isProposal = transferAction.type === "propose";
        const isBuy = transferAction.type === "buy";
        const amount = isProposal ? Number(proposalAmount) : player.transferValue;
        const validAmount = Number.isSafeInteger(amount) && amount > 0;
        const budgetAfter = team.budget + (transferAction.type === "sell" ? amount : -amount);
        const title = isProposal ? "Apresentar proposta" : isBuy ? "Confirmar contratação" : listedForTransfer.includes(player.id) ? "Retirar do mercado" : "Colocar jogador à venda";
        const confirmLabel = isProposal ? "Enviar proposta" : isBuy ? "Confirmar compra" : listedForTransfer.includes(player.id) ? "Retirar do mercado" : "Colocar à venda";
        return createPortal(
          <div className="game-modal-backdrop fixed inset-0 z-[90] flex items-start justify-center overflow-y-auto bg-black/70 p-4" role="dialog" aria-modal="true" aria-label={title} onClick={() => setTransferAction(null)}>
            <section className="game-modal-panel mt-8 w-full max-w-md rounded-xl border border-border bg-card p-4 shadow-2xl sm:p-5" onClick={(event) => event.stopPropagation()}>
              <div className="flex items-start justify-between gap-3 border-b border-border pb-3">
                <div><div className="text-[10px] font-bold uppercase tracking-wider text-primary">Mercado de transferências</div><h3 className="mt-1 text-lg font-bold">{title}</h3></div>
                <button type="button" className={btn2} onClick={() => setTransferAction(null)}>Fechar</button>
              </div>
              <div className="mt-4 flex items-center justify-between gap-3">
                <div className="min-w-0"><div className="font-semibold">{player.name}</div><div className="text-xs text-muted-foreground">{player.position} · Rating {player.rating}</div></div>
                <div className="text-right"><div className="text-[9px] font-bold uppercase text-muted-foreground">Valor de mercado</div><div className="font-mono-num font-bold">{formatMoney(player.transferValue)}</div></div>
              </div>
              {isProposal && <label className="mt-4 block text-sm font-medium">Valor da proposta (€)
                <input type="number" min="1" step="10000" autoFocus className="mt-1 w-full rounded-md border border-border bg-background px-3 py-2 font-mono-num text-base" value={proposalAmount} onChange={(event) => setProposalAmount(event.target.value)} />
              </label>}
              {isBuy && <div className="mt-4 flex items-center justify-between rounded-lg bg-background/70 p-3 text-sm"><span>Valor a pagar</span><b className="font-mono-num">{formatMoney(amount)}</b></div>}
              {transferAction.type !== "sell" && <div className="mt-3 rounded-lg border border-border p-3">
                <div className="flex justify-between gap-3 text-xs text-muted-foreground"><span>Orçamento atual</span><span className="font-mono-num">{formatMoney(team.budget)}</span></div>
                <div className="mt-1 flex justify-between gap-3 text-sm font-semibold"><span>{isProposal ? "Orçamento após proposta" : "Orçamento após operação"}</span><span className={`font-mono-num ${budgetAfter < 0 ? "text-red-600" : "text-green-600 dark:text-green-400"}`}>{formatMoney(budgetAfter)}</span></div>
              </div>}
              {transferAction.type === "sell" && listedForTransfer.includes(player.id) && <p className="mt-4 rounded-lg bg-background/70 p-3 text-sm text-muted-foreground">O jogador será retirado da lista de transferências. Continua no teu plantel.</p>}
              <div className="mt-4 flex justify-end gap-2">
                <button type="button" className={btn2} onClick={() => setTransferAction(null)}>Cancelar</button>
                <button type="button" className={btn} disabled={!validAmount || (transferAction.type !== "sell" && amount > team.budget)} onClick={() => { if (transferAction.type === "propose") propose(player.id, amount); else if (transferAction.type === "buy") buy(player.id); else sell(player.id); setTransferAction(null); }}>{confirmLabel}</button>
              </div>
            </section>
          </div>,
          document.body,
        );
      })()}
      <section className={`${card} overflow-hidden`} aria-labelledby="my-squad-title">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 id="my-squad-title" className="font-semibold">O meu plantel</h3>
          </div>
          <span className="rounded-md bg-background/60 px-2 py-1 text-xs font-bold">{mine.length} / 25 jogadores</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[860px] table-fixed text-sm">
            <colgroup><col className="w-14" /><col /><col className="w-[88px]" /><col className="w-40" /><col className="w-40" /></colgroup>
            <thead className="text-left text-[10px] font-bold uppercase tracking-wide text-muted-foreground">
              <tr><th className="pb-2">Pos.</th><th className="pb-2 pr-2">Jogador</th><th className="pb-2 pr-3 text-right">Rating</th><th className="pb-2 pr-3 text-right">Valor</th><th className="pb-2"></th></tr>
            </thead>
            <tbody>
              {mine.map((player) => (
                <tr key={player.id} className="border-t border-border">
                  <td className="py-2 font-mono-num text-xs">{player.position}</td>
                  <td className="py-2">
                    <span className="inline-flex min-w-0 items-center gap-1.5">
                      <Flag code={player.nationality} size={17} />
                      <button type="button" className="truncate text-left font-medium hover:underline" onClick={() => onPlayerClick(player.id)}>{player.name}</button>
                    </span>
                  </td>
                  <td className="py-2 text-right font-mono-num font-bold">{player.rating}</td>
                  <td className="py-2 text-right font-mono-num text-xs">{formatMoney(player.transferValue)}</td>
                  <td className="py-2 pl-2 text-right"><button className={listedForTransfer.includes(player.id) ? btn : btn2} onClick={() => setTransferAction({ type: "sell", playerId: player.id })}>{listedForTransfer.includes(player.id) ? "À venda" : "Vender"}</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

function CupView({ state }: { state: GameState }) {
  const cup = state.cup;
  const [viewTeamId, setViewTeamId] = useState<number | null>(null);
  const [highlightTeamId, setHighlightTeamId] = useState<number | null>(null);
  const currentRoundIndex = cup.rounds.findIndex((round) => round.ties.some((tie) => tie.winnerId === null));
  const displayedRounds = [...cup.rounds].map((round, index) => ({ round, index })).reverse();

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-amber-500/25 bg-gradient-to-r from-amber-500/[0.07] to-transparent px-3 py-2">
        <p className="text-[10px] text-muted-foreground sm:text-xs">Eliminatórias disputadas nas jornadas {GAME_CONFIG.cupRounds.join(", ")}.</p>
        {cup.winnerId !== null && state.teams[cup.winnerId] ? (
          <div className="flex items-center gap-2 rounded-md border border-amber-500/40 bg-amber-500/10 px-3 py-1.5">
            <span className="text-xl">🏆</span>
            <div><div className="text-[9px] font-bold uppercase tracking-wider text-amber-700 dark:text-amber-300">Ergueu a Taça</div><TeamIdentity team={state.teams[cup.winnerId] as Team} bold /></div>
          </div>
        ) : currentRoundIndex >= 0 ? (
          <div className="rounded-md border border-amber-500/40 bg-amber-500/10 px-3 py-1.5">
            <span className="text-[10px] font-bold uppercase tracking-wide text-amber-700 dark:text-amber-300">Em disputa: </span>
            <span className="text-[10px] font-black sm:text-xs">{cup.rounds[currentRoundIndex]?.name}</span>
          </div>
        ) : null}
      </div>
      {displayedRounds.map(({ round, index }) => {
        const isCurrent = index === currentRoundIndex;
        const isComplete = round.ties.every((tie) => tie.winnerId !== null);
        return (
          <section key={index} className={`overflow-hidden rounded-xl border ${isCurrent ? "border-amber-500/60 bg-amber-500/[0.035] shadow-sm shadow-amber-500/5" : "border-border bg-card"}`}>
            <div className={`flex flex-wrap items-center justify-between gap-2 border-b px-4 py-2.5 ${isCurrent ? "border-amber-500/30 bg-amber-500/10" : "border-border bg-background/30"}`}>
              <div className="flex items-center gap-2"><span className={`h-2 w-2 rounded-full ${isCurrent ? "bg-amber-500 shadow-[0_0_0_3px_rgba(245,158,11,0.15)]" : isComplete ? "bg-muted-foreground/40" : "bg-primary/60"}`} /><h3 className="text-[11px] font-black tracking-wide sm:text-xs">{round.name}</h3></div>
              {isCurrent ? <span className="rounded-full bg-amber-500 px-2.5 py-1 text-[9px] font-black uppercase tracking-wider text-black">Em jogo</span> : isComplete ? <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">Concluída</span> : <span className="text-[10px] text-muted-foreground">Por disputar</span>}
            </div>
            <div className={`grid gap-2.5 p-3 ${round.ties.length === 1 ? "mx-auto w-full max-w-2xl" : "sm:grid-cols-2"}`}>
              {round.ties.map((tie, j) => {
                const h = state.teams[tie.homeId] as Team;
                const a = state.teams[tie.awayId] as Team;
                const involved = highlightTeamId === h.id || highlightTeamId === a.id;
                const pathMatch = highlightTeamId !== null && involved;
                const dimmed = highlightTeamId !== null && !involved;
                const homeWon = tie.winnerId === h.id;
                const awayWon = tie.winnerId === a.id;
                const mine = tie.homeId === state.userTeamId || tie.awayId === state.userTeamId;
                const score = tie.homeGoals === null ? "–" : `${tie.homeGoals}-${tie.awayGoals}`;
                const userOutcome = mine && tie.winnerId !== null ? tie.winnerId === state.userTeamId ? (tie.penalties ? "Apurou-se nos penáltis" : "Apurou-se") : (tie.penalties ? "Eliminado nos penáltis" : "Eliminado") : null;
                const teamButton = (team: Team, side: "home" | "away", won: boolean) => {
                  const identity = <span className={`flex min-w-0 items-center gap-2 text-[10px] sm:text-xs ${side === "away" ? "flex-row-reverse text-right" : ""} ${won ? "font-black" : "font-medium"} ${tie.winnerId !== null && !won ? "opacity-45 grayscale" : ""}`}><span className={side === "home" ? "-rotate-12" : "rotate-12"}><TeamBadge team={team} size={26} /></span><span className="min-w-0 truncate">{team.name}</span>{won && <span className="text-[10px] text-amber-500" aria-label="Apurado">●</span>}</span>;
                  const highlightProps = { onMouseEnter: () => setHighlightTeamId(team.id), onMouseLeave: () => setHighlightTeamId(null), onFocus: () => setHighlightTeamId(team.id), onBlur: () => setHighlightTeamId(null) };
                  return team.id === state.userTeamId ? <span {...highlightProps} className="min-w-0 cursor-default">{identity}</span> : (
                    <button type="button" className={`min-w-0 rounded-md px-1 py-1 text-left transition-colors hover:bg-white/[0.06] focus:outline-none focus:ring-2 focus:ring-primary/60 ${side === "away" ? "text-right" : ""}`} {...highlightProps} onClick={() => setViewTeamId(team.id)} title={`Ver plantel de ${team.name} · realçar percurso`}>{identity}</button>
                  );
                };
                return (
                  <div key={j} className={`rounded-lg border p-2.5 transition-all duration-200 ${pathMatch ? "border-amber-500 bg-amber-500/10 shadow-md shadow-amber-500/10 scale-[1.01]" : mine ? "border-primary/30 bg-primary/[0.045]" : "border-border/70 bg-background/35"} ${dimmed ? "opacity-30" : "opacity-100"}`}>
                    <div className="grid grid-cols-[minmax(0,1fr)_54px_minmax(0,1fr)] items-center gap-1.5">
                      {teamButton(h, "home", homeWon)}
                      <div className="text-center"><div className={`font-mono-num text-sm font-black ${tie.penalties ? "text-amber-600 dark:text-amber-400" : ""}`}>{score}</div>{tie.penalties && <div className="mt-0.5 text-[8px] font-black uppercase tracking-wider text-amber-600 dark:text-amber-400">Pen.</div>}</div>
                      {teamButton(a, "away", awayWon)}
                    </div>
                    {userOutcome && <div className={`mt-1.5 text-center text-[10px] font-bold ${tie.winnerId === state.userTeamId ? "text-green-600 dark:text-green-400" : "text-red-600 dark:text-red-400"}`}>{userOutcome}</div>}
                    {tie.penalties && <div className="mt-1 text-center text-[9px] font-semibold text-amber-700 dark:text-amber-300">Decidido nas grandes penalidades</div>}
                  </div>
                );
              })}
            </div>
          </section>
        );
      })}
      {viewTeamId !== null && state.teams[viewTeamId] && <TeamSquadModal state={state} team={state.teams[viewTeamId] as Team} onClose={() => setViewTeamId(null)} />}
    </div>
  );
}

function History({ state }: { state: GameState }) {
  const history = state.history ?? [];
  const chronological = [...history].sort((a, b) =>
    Number(a.season.slice(0, 4)) - Number(b.season.slice(0, 4)),
  );
  const trophyGroups = [
    ...Array.from({ length: 4 }, (_, index) => {
      const division = index + 1;
      return {
        key: `division-${division}`,
        label: `Div. ${division}`,
        tone: ["gold", "silver", "bronze", "blue"][index] ?? "gold",
        entries: chronological.filter((item) => item.division === division && item.position === 1),
      };
    }),
    {
      key: "cup",
      label: "Taça",
      tone: "cup",
      entries: chronological.filter((item) => item.cupWinner ?? item.note.includes("Taça")),
    },
  ];
  const trophyCount = trophyGroups.reduce((total, group) => total + group.entries.length, 0);
  const clubStats = new Map<string, { club: string; clubId?: number; trophies: number }>();
  for (const group of trophyGroups) {
    for (const item of group.entries) {
      const key = String(item.clubId ?? item.club);
      const current = clubStats.get(key) ?? { club: item.club, clubId: item.clubId, trophies: 0 };
      current.trophies += 1;
      clubStats.set(key, current);
    }
  }
  const mostSuccessfulClub = [...clubStats.values()].sort((a, b) =>
    b.trophies - a.trophies || a.club.localeCompare(b.club, "pt"),
  )[0];

  const trophyTone: Record<string, string> = {
    gold: "border-amber-500/45 bg-gradient-to-b from-amber-500/15 to-amber-500/[0.03] text-amber-600 dark:text-amber-400",
    silver: "border-slate-400/50 bg-gradient-to-b from-slate-300/20 to-slate-500/[0.03] text-slate-500 dark:text-slate-300",
    bronze: "border-orange-700/35 bg-gradient-to-b from-orange-700/10 to-orange-900/[0.03] text-orange-700 dark:text-orange-400",
    blue: "border-sky-500/35 bg-gradient-to-b from-sky-500/10 to-sky-500/[0.03] text-sky-600 dark:text-sky-400",
    cup: "border-violet-500/35 bg-gradient-to-b from-violet-500/10 to-violet-500/[0.03] text-violet-600 dark:text-violet-400",
  };

  return (
    <div className="space-y-5">
      <section className="rounded-xl border border-border bg-card p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="text-[10px] font-black uppercase tracking-[0.18em] text-primary">Percurso desportivo</div>
            <div className="mt-1 flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <span className="font-mono-num text-2xl font-black">{history.length}</span>
              <span className="text-xs text-muted-foreground">épocas</span>
              <span className="font-mono-num text-2xl font-black">{trophyCount}</span>
              <span className="text-xs text-muted-foreground">troféus conquistados</span>
            </div>
          </div>
          {mostSuccessfulClub && (
            <div className="min-w-0 rounded-lg border border-amber-500/25 bg-amber-500/[0.06] px-3 py-2">
              <div className="text-[9px] font-black uppercase tracking-[0.14em] text-amber-700 dark:text-amber-300">Clube com mais conquistas</div>
              <div className="mt-1 flex items-center gap-2 text-sm font-bold">
                {mostSuccessfulClub.clubId && state.teams[mostSuccessfulClub.clubId]
                  ? <TeamBadge team={state.teams[mostSuccessfulClub.clubId] as Team} size={23} />
                  : null}
                <span className="max-w-52 truncate">{mostSuccessfulClub.club}</span>
                <span className="shrink-0 rounded-md bg-amber-500/15 px-1.5 py-0.5 font-mono-num text-xs">×{mostSuccessfulClub.trophies}</span>
              </div>
            </div>
          )}
        </div>
      </section>

      <section className={card}>
        <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
          <div>
            <div className="text-[10px] font-black uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400">Palmarés</div>
            <h3 className="text-xl font-black">Sala de Troféus</h3>
          </div>
          <span className="text-xs text-muted-foreground">{trophyCount} {trophyCount === 1 ? "troféu" : "troféus"}</span>
        </div>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
          {trophyGroups.map((group) => {
            const won = group.entries.length > 0;
            return (
              <article key={group.key} className={`relative flex min-h-44 flex-col items-center rounded-xl border p-3 text-center shadow-sm ${trophyTone[group.tone]} ${won ? "" : "border-dashed opacity-65"}`}>
                {won && group.entries.length > 1 && (
                  <span className="absolute right-2 top-2 rounded-full bg-foreground px-2 py-0.5 font-mono-num text-[10px] font-black text-background">×{group.entries.length}</span>
                )}
                <div
                  className={`mt-1 flex h-[52px] items-end justify-center leading-none drop-shadow-sm ${won ? "" : "grayscale opacity-30"} ${group.key === "cup" ? "grayscale brightness-125" : ""}`}
                  style={{ fontSize: ({ "division-1": 52, "division-2": 48, "division-3": 44, "division-4": 40, cup: 52 } as Record<string, number>)[group.key] ?? 48 }}
                  aria-label={won ? "Troféu conquistado" : "Troféu por conquistar"}
                >🏆</div>
                <div className="mt-3 text-sm font-black">{group.label}</div>
                {won ? (
                  <div className="mt-2 w-full space-y-1.5 border-t border-current/15 pt-2 text-left">
                    {group.entries.map((item, index) => {
                      const team = item.clubId ? state.teams[item.clubId] as Team | undefined : undefined;
                      return (
                        <div key={`${item.season}-${item.clubId ?? item.club}-${index}`} className="flex min-w-0 items-center gap-1.5 text-[10px] leading-tight">
                          {team ? <TeamBadge team={team} size={17} /> : null}
                          <span className="min-w-0 flex-1">
                            <span className="block font-bold">{item.season}</span>
                            <span className="block truncate text-muted-foreground">{item.club}</span>
                          </span>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="mt-2 border-t border-current/15 pt-2 text-[10px] font-semibold text-muted-foreground">Por conquistar</div>
                )}
              </article>
            );
          })}
        </div>
      </section>

      <section className={card}>
        <div className="mb-3 flex flex-wrap items-end justify-between gap-2">
          <div>
            <div className="text-[10px] font-black uppercase tracking-[0.16em] text-primary">Evolução</div>
            <h3 className="text-xl font-black">Percurso por época</h3>
          </div>
          <span className="text-xs text-muted-foreground">Da primeira à última época</span>
        </div>
        {chronological.length ? (
          <div className="space-y-2">
            {chronological.map((item, index) => {
              const team = item.clubId ? state.teams[item.clubId] as Team | undefined : undefined;
              const wonCup = item.cupWinner ?? item.note.includes("Taça");
              const cupPerformance = item.cupPerformance ?? (wonCup ? "Vencedor" : "—");
              const wonDivision = item.division > 0 && item.position === 1;
              const divisionTone = trophyTone[trophyGroups[item.division - 1]?.tone ?? "gold"];
              const divisionTextTone = divisionTone.split(" ").filter((className) => className.startsWith("text-")).join(" ");
              return (
                <div key={`${item.season}-${item.clubId ?? item.club}-${index}`} className="overflow-x-auto rounded-lg border border-border bg-background/35 p-2">
                  <div className="flex min-w-[570px] items-center gap-1.5">
                    <div className="flex h-12 w-[88px] shrink-0 items-center justify-center rounded-md border border-border bg-card px-2">
                      <span className="font-mono-num text-xs font-black">{item.season}</span>
                    </div>
                    <div className={`flex h-12 w-[82px] shrink-0 items-center justify-center rounded-md border px-2 ${wonDivision ? divisionTone : `border-border bg-card ${divisionTextTone}`}`}>
                      <span className="text-xs font-black">{item.division > 0 ? `Div. ${item.division}` : "Fora"}</span>
                    </div>
                    <div className="flex h-12 min-w-0 flex-1 items-center gap-2 rounded-md border border-border bg-card px-2">
                      {team ? <TeamBadge team={team} size={25} /> : null}
                      <div className="min-w-0 flex-1">
                        <div className="truncate text-xs font-black">{item.club}</div>
                        <div className="text-[10px] text-muted-foreground">{item.points} pts <span className="mx-1">·</span><b className="text-foreground">{item.position}.º lugar</b></div>
                      </div>
                    </div>
                    <div className={`flex h-12 w-[126px] shrink-0 flex-col items-center justify-center rounded-md border px-2 ${wonCup ? "border-amber-500/40 bg-amber-500/10" : "border-border bg-card"}`}>
                      <span className="text-[8px] font-bold uppercase tracking-wide text-muted-foreground">Taça</span>
                      <span className={`max-w-full truncate text-center text-[10px] font-black ${wonCup ? "text-amber-700 dark:text-amber-300" : "text-muted-foreground"}`}>{cupPerformance}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : <p className="text-sm text-muted-foreground">A evolução ficará disponível após a primeira época concluída.</p>}
      </section>
    </div>
  );
}
