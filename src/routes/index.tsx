function CelebrationPopup({ state }: { state: GameState }) {
  const { dismissCelebration } = useGame();
  const celebration = state.celebration;
  if (!celebration) return null;
  const team = state.teams[celebration.teamId] as Team;
  const title =
    celebration.type === "double"
      ? "DOBRADINHA!"
      : celebration.type === "league"
        ? "CAMPEÕES!"
        : celebration.type === "cup"
          ? "VENCEDORES DA TAÇA!"
          : "SUBIDA DE DIVISÃO!";

  return (
    <div className="game-modal-backdrop fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/70 p-4">
      <div className="game-modal-panel max-h-[calc(100dvh-2rem)] w-full max-w-md overflow-y-auto rounded-xl border border-primary bg-card p-6 text-center shadow-2xl">
        <div className="text-5xl">{celebration.type === "double" ? "🏆🏆" : celebration.type === "promotion" ? "⬆️🏆" : "🏆"}</div>
        <div className="mt-3 text-2xl font-black tracking-wide text-primary">{title}</div>
        <div className="mt-2 text-lg font-semibold">{team?.name}</div>
        <div className="mt-1 text-sm text-muted-foreground">{celebration.season}</div>
        <div className="mt-4 space-y-1 text-sm">
          {(celebration.type === "league" || celebration.type === "double") && <div>🏆 Campeão da Liga</div>}
          {(celebration.type === "cup" || celebration.type === "double") && <div>🏆 Vencedor da Taça</div>}
          {celebration.type === "promotion" && <div>⬆️ Subida de divisão</div>}
        </div>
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
    const phaseElapsed = Math.min(10000, elapsedMs);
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
    const phaseElapsed = Math.min(10000, elapsedMs);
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
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background: `linear-gradient(90deg, ${home.primaryColor} 0%, ${home.primaryColor} 18%, #10251B 50%, ${away.primaryColor} 82%, ${away.primaryColor} 100%)`,
          }}
          aria-hidden="true"
        />
        <div className="relative z-10">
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

          <StartingLineups home={home} away={away} state={state} onPlayerClick={onPlayerClick} />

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
  const phaseElapsed = Math.min(10000, elapsedMs);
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
    goals: sum.goals + item.goalsLeague + item.goalsCup,
    yellowCards: sum.yellowCards + (item.yellowCards ?? 0),
    redCards: sum.redCards + (item.redCards ?? 0),
  }), { appearances: 0, goals: 0, yellowCards: 0, redCards: 0 });

  return createPortal(
    <div className="game-modal-backdrop fixed inset-0 z-[70] flex items-start justify-center overflow-y-auto bg-black/70 p-4" role="dialog" aria-modal="true" aria-label={`Ficha de ${player.name}`} onClick={onClose}>
      <div className="game-modal-panel max-h-[calc(100dvh-2rem)] w-full max-w-xl overflow-y-auto rounded-xl border border-border bg-card p-4 shadow-2xl sm:p-5" onClick={(event) => event.stopPropagation()}>
        <div
          className="relative -mx-4 -mt-4 mb-4 overflow-hidden rounded-t-xl border-b border-white/15 px-4 py-4 sm:-mx-5 sm:-mt-5 sm:px-5"
          style={{
            background: currentTeam
              ? `linear-gradient(110deg, ${currentTeam.primaryColor} 0%, ${currentTeam.primaryColor} 38%, ${currentTeam.secondaryColor} 100%)`
              : "linear-gradient(110deg, #26352c 0%, #17251d 100%)",
          }}
        >
          <div className="absolute inset-0 bg-black/20" />
          <div className="relative flex items-start justify-between gap-3 text-white drop-shadow-[0_2px_3px_rgba(0,0,0,0.65)]">
            <div className="flex min-w-0 items-center gap-3">
              <Flag code={player.nationality} size={28} />
              <div className="min-w-0">
                <div className="font-club-name text-2xl font-semibold leading-none tracking-tight sm:text-3xl">{player.name}</div>
                <div className="mt-1.5 text-sm font-medium text-white/85">{player.position} · Rating {player.rating} · Valor {formatMoney(player.transferValue)}</div>
              </div>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              {currentTeam && (
                <div className="flex flex-col items-center gap-1 text-center">
                  <TeamBadge team={currentTeam} size={42} />
                  <span className="max-w-24 truncate text-xs font-semibold text-white/90">{currentTeam.name}</span>
                </div>
              )}
              <button className="rounded-md border border-white/20 bg-black/20 px-3 py-2 text-white hover:bg-black/30" onClick={onClose} aria-label="Fechar">✕</button>
            </div>
          </div>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
          <div className="rounded-md border border-border p-3"><div className="text-xs text-muted-foreground">Épocas</div><div className="text-xl font-bold">{new Set(allRecords.map((record) => record.season)).size}</div></div>
          <div className="rounded-md border border-border p-3"><div className="text-xs text-muted-foreground">Presenças</div><div className="text-xl font-bold">{totals.appearances}</div></div>
          <div className="rounded-md border border-border p-3"><div className="text-xs text-muted-foreground">⚽ Golos</div><div className="text-xl font-bold">{totals.goals}</div></div>
          <div className="rounded-md border border-border p-3"><div className="text-xs text-muted-foreground">🟨 Amarelos</div><div className="text-xl font-bold">{totals.yellowCards}</div></div>
          <div className="rounded-md border border-border p-3"><div className="text-xs text-muted-foreground">🟥 Vermelhos</div><div className="text-xl font-bold">{totals.redCards}</div></div>
          <div className="rounded-md border border-border p-3"><div className="text-xs text-muted-foreground">⚽ Golos/jogo</div><div className="text-xl font-bold">{totals.appearances ? (totals.goals / totals.appearances).toLocaleString("pt-PT", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : "—"}</div></div>
          <div className="rounded-md border border-border p-3"><div className="text-xs text-muted-foreground">🟨 Amarelos/jogo</div><div className="text-xl font-bold">{totals.appearances ? (totals.yellowCards / totals.appearances).toLocaleString("pt-PT", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : "—"}</div></div>
          <div className="rounded-md border border-border p-3"><div className="text-xs text-muted-foreground">🟥 Vermelhos/jogo</div><div className="text-xl font-bold">{totals.appearances ? (totals.redCards / totals.appearances).toLocaleString("pt-PT", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : "—"}</div></div>
        </div>
        <div className="mt-5 font-semibold">Histórico de carreira</div>
        {allRecords.length ? (
          <div className="mt-2 overflow-x-auto">
            <table className="w-full min-w-[350px] text-sm">
              <thead className="text-left text-xs text-muted-foreground"><tr><th className="py-1">Época</th><th>Clube</th><th className="text-right">J</th><th className="text-right">⚽</th><th className="text-right">🟨</th><th className="text-right">🟥</th></tr></thead>
              <tbody>{allRecords.map((record, index) => {
                const club = record.teamId === null ? undefined : state.teams[record.teamId];
                return (
                  <tr key={`${record.season}-${index}`} className="border-t border-border">
                    <td className="py-2 font-mono-num whitespace-nowrap">{record.season}</td>
                    <td><span className="inline-flex min-w-0 items-center gap-1.5"><Flag code={club?.country ?? "POR"} size={15} /><span className="truncate">{record.teamName}</span></span></td>
                    <td className="text-right font-mono-num">{record.appearances}</td>
                    <td className="text-right font-mono-num">{record.goalsLeague + record.goalsCup}</td>
                    <td className="text-right font-mono-num">{record.yellowCards ?? 0}</td>
                    <td className="text-right font-mono-num">{record.redCards ?? 0}</td>
                  </tr>
                );
              })}</tbody>
            </table>
          </div>
        ) : <p className="mt-2 text-sm text-muted-foreground">Ainda não há épocas concluídas registadas.</p>}
        <div className="mt-3 text-xs text-muted-foreground">Os jogos incluem Liga e Taça. As presenças contam sempre que o jogador entra em campo.</div>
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
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="font-semibold">Calendário</div>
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
  const [pos, setPos] = useState<Position | "ALL">("ALL");
  const [search, setSearch] = useState("");
  const [minRating, setMinRating] = useState("");
  const [maxValue, setMaxValue] = useState("");
  const [maxPrice, setMaxPrice] = useState(true);
  const [marketSeed] = useState(() => Math.random());
  const [marketPage, setMarketPage] = useState(0);
  useEffect(() => setMarketPage(0), [pos, search, minRating, maxValue, maxPrice]);
  const team = userTeam(state);
  const marketOpen = [1, 2, 3, 4, 10, 11].includes(state.round);
  const proposals = state.transferProposals ?? [];
  const transferRecords = [...(state.transferHistory ?? [])].reverse();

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

    // Sem filtros, apresenta uma montra aleatória e estável de 40 jogadores.
    // Qualquer pesquisa/filtro explícito consulta o universo completo.
    const hasExplicitFilter = Boolean(
      query || pos !== "ALL" || minRating !== "" || maxValue !== "" || !maxPrice,
    );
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

  const mine = sortSquad(getPlayers(team.playerIds, state.players));
  const pageSize = 10;
  const totalPages = Math.max(1, Math.ceil(market.length / pageSize));
  const currentPage = Math.min(marketPage, totalPages - 1);
  const pagePlayers = market.slice(currentPage * pageSize, (currentPage + 1) * pageSize);
  return (
    <>
      {proposals.map((proposal) => {
        const player = state.players[proposal.playerId];
        const seller = state.teams[proposal.sellerTeamId];
        if (!player || !seller || proposal.counterAmount === undefined) return null;
        return (
          <div key={proposal.playerId} className={`${card} mb-3 flex flex-wrap items-center justify-between gap-3`}>
            <div className="text-sm"><b>{seller.name}</b> contrapõe <b className="text-primary">{formatMoney(proposal.counterAmount)}</b> por {player.name} (proposta inicial: {formatMoney(proposal.amount)})</div>
            <div className="flex gap-2"><button className={btn} onClick={() => acceptCounter(player.id)}>Aceitar</button><button className={btn2} onClick={() => rejectCounter(player.id)}>Recusar</button></div>
          </div>
        );
      })}
      <div className={`${card} mb-4 overflow-hidden`}>
        <div className="mb-2 flex items-center justify-between gap-3">
          <div className="font-semibold">Histórico de transferências</div>
          {transferRecords.length > 1 && <span className="text-[10px] uppercase tracking-wider text-muted-foreground">Mercado em movimento</span>}
        </div>
        {transferRecords.length ? (
          <div className="transfer-ticker relative overflow-hidden" aria-label="Histórico recente de transferências; faixa em movimento contínuo">
            <style>{`
              @keyframes transferTicker { from { transform: translateX(0); } to { transform: translateX(-50%); } }
              .transfer-ticker-track { display: flex; width: max-content; animation: transferTicker 48s linear infinite; }
              .transfer-ticker:hover .transfer-ticker-track, .transfer-ticker:focus-within .transfer-ticker-track { animation-play-state: paused; }
              @media (prefers-reduced-motion: reduce) { .transfer-ticker-track { animation: none; } }
            `}</style>
            <div className="transfer-ticker-track">
              {[0, 1].map((copy) => (
                <div key={copy} className="flex shrink-0 items-center">
                  {transferRecords.slice(0, 20).map((record, i) => {
                    const from = state.teams[record.fromTeamId];
                    const to = state.teams[record.toTeamId];
                    return (
                      <div key={`${copy}-${record.seasonYear}-${record.round}-${record.playerId}-${i}`} className="mx-2 flex shrink-0 items-center gap-2 rounded-md border border-border/70 bg-background/50 px-3 py-2 text-xs">
                        <span className="max-w-36 truncate font-semibold" title={record.playerName}>{record.playerName}</span>
                        <span className="flex items-center gap-1.5 text-muted-foreground">
                          {from ? <><TeamBadge team={from} size={18} /><span className="max-w-28 truncate">{from.name}</span></> : "Clube"}
                        </span>
                        <span className="text-primary">→</span>
                        <span className="flex items-center gap-1.5 text-muted-foreground">
                          {to ? <><TeamBadge team={to} size={18} /><span className="max-w-28 truncate">{to.name}</span></> : "Clube"}
                        </span>
                        <span className="whitespace-nowrap font-mono-num font-bold">{formatMoney(record.amount)}</span>
                        {record.counteroffered && <span className="whitespace-nowrap text-[10px] text-muted-foreground">Contraproposta</span>}
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        ) : <p className="text-xs text-muted-foreground">Ainda não há transferências registadas nesta carreira.</p>}
      </div>
      <div className="grid items-stretch gap-4 lg:grid-cols-2">
      <div className={`${card} flex flex-col`}>        <div className="mb-2 flex flex-wrap items-center justify-between gap-2"><span className="font-semibold">Mercado</span><span className={`text-xs ${marketOpen ? "text-green-600" : "text-muted-foreground"}`}>{marketOpen ? "Janela aberta" : "Mercado fechado"}</span></div>
        <div className="mb-3 space-y-2">
          <input
            className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm"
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
          <div className="flex flex-wrap items-center gap-2">
            <label className="flex items-center gap-1 text-xs text-muted-foreground">
              Rating ≥
              <input
                type="number"
                min="0"
                max="100"
                className="w-16 rounded-md border border-border bg-background px-2 py-1 text-sm text-foreground"
                value={minRating}
                onChange={(e) => setMinRating(e.target.value)}
              />
            </label>
            <label className="flex items-center gap-1 text-xs text-muted-foreground">
              Valor ≤
              <input
                type="number"
                min="0"
                className="w-28 rounded-md border border-border bg-background px-2 py-1 text-sm text-foreground"
                placeholder="€"
                value={maxValue}
                onChange={(e) => setMaxValue(e.target.value)}
              />
            </label>
            <label className="flex items-center gap-1 text-xs">
              <input type="checkbox" checked={maxPrice} onChange={(e) => setMaxPrice(e.target.checked)} />
              Só os que posso pagar
            </label>
            <button
              className={btn2}
              onClick={() => {
                setSearch("");
                setMinRating("");
                setMaxValue("");
                setPos("ALL");
              }}
            >
              Limpar filtros
            </button>
          </div>
        </div>
        <div className="flex-1">
          <table className="w-full table-fixed text-sm">
          <thead className="text-left text-xs text-muted-foreground">
            <tr>
              <th className="pr-3">Pos.</th>
              <th className="w-[38%] pr-2">Jogador / Clube</th>
              <th className="text-left">Rating</th>
              <th className="text-right">Valor</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {pagePlayers.map(({ player, teamId }) => (
              <tr key={player.id} className="border-t border-border">
                <td className="py-1.5 pr-3 font-mono-num text-xs">{player.position}</td>
                                <td className="pr-2">
                  <div className="min-w-0">
                    <div className="flex min-w-0 items-center gap-2">
                      <Flag code={player.nationality} size={16} />
                      <button type="button" className="truncate text-left font-medium hover:underline" onClick={() => onPlayerClick(player.id)}>{player.name}</button>
                    </div>
                    <div className="mt-0.5 flex min-w-0 items-center gap-2 text-xs text-muted-foreground">
                      {teamId ? (
                        <>
                          <TeamBadge team={state.teams[teamId] as Team} size={16} />
                          <span className="truncate">{state.teams[teamId]?.name}</span>
                        </>
                      ) : "Livre"}
                    </div>
                  </div>
                </td>
                <td className="text-left font-mono-num">{player.rating}</td>
                <td className="text-right font-mono-num text-xs">{formatMoney(player.transferValue)}</td>
                <td className="pl-2 text-right">
                  {teamId ? <button className={btn2} disabled={!marketOpen} onClick={() => { const raw = window.prompt(`Proposta por ${player.name} (referência: ${formatMoney(player.transferValue)})`, String(player.transferValue)); if (raw !== null) { const amount = Number(raw.replace(/[^0-9]/g, "")); if (amount > 0) propose(player.id, amount); } }}>Propor</button> : <button className={btn2} disabled={!marketOpen} onClick={() => buy(player.id)}>Comprar</button>}
                </td>
              </tr>
            ))}
          </tbody>
          </table>
        </div>
        <div className="mt-3 flex items-center justify-between border-t border-border pt-3 text-xs">
          <span className="text-muted-foreground">
            {market.length === 0 ? "Nenhum jogador encontrado" : `A mostrar ${currentPage * pageSize + 1}–${Math.min((currentPage + 1) * pageSize, market.length)} de ${market.length}`}
          </span>
          <div className="flex items-center gap-1">
            <button className={btn2} disabled={currentPage === 0} onClick={() => setMarketPage((p) => Math.max(0, p - 1))}>Anterior</button>
            <span className="px-2 text-muted-foreground">{currentPage + 1}/{totalPages}</span>
            <button className={btn2} disabled={currentPage >= totalPages - 1} onClick={() => setMarketPage((p) => Math.min(totalPages - 1, p + 1))}>Seguinte</button>
          </div>
        </div>
      </div>
      <div className={card}>
        <div className="mb-2 font-semibold">O meu plantel ({mine.length})</div>
        <table className="w-full text-sm">
          <tbody>
            {mine.map((p) => (
              <tr key={p.id} className="border-t border-border">
                <td className="py-1.5 font-mono-num text-xs">{p.position}</td>
                <td>
                  <span className="inline-flex items-center gap-1">
                    <Flag code={p.nationality} size={16} />
                    <button type="button" className="text-left hover:underline" onClick={() => onPlayerClick(p.id)}>{p.name}</button>
                  </span>
                </td>
                <td className="text-right font-mono-num">{p.rating}</td>
                <td className="text-right font-mono-num text-xs">{formatMoney(p.transferValue)}</td>
                <td className="pl-2 text-right">
                  <button className={btn2} onClick={() => sell(p.id)}>Vender</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      </div>
    </>
  );
}

function CupView({ state }: { state: GameState }) {
  const cup = state.cup;
  const [viewTeamId, setViewTeamId] = useState<number | null>(null);
  const [highlightTeamId, setHighlightTeamId] = useState<number | null>(null);
  const currentRoundIndex = cup.rounds.findIndex((round) => round.ties.some((tie) => tie.winnerId === null));
  const displayedRounds = [...cup.rounds].map((round, index) => ({ round, index })).reverse();
  const clearHighlight = () => setHighlightTeamId(null);

  return (
    <div className="space-y-4">
      <div className="relative overflow-hidden rounded-xl border border-amber-500/30 bg-gradient-to-br from-amber-500/10 via-card to-card p-4">
        <div className="pointer-events-none absolute -right-5 -top-8 text-8xl opacity-[0.08]" aria-hidden="true">🏆</div>
        <div className="relative flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="text-[10px] font-black uppercase tracking-[0.24em] text-amber-600 dark:text-amber-400">Competição a eliminar</div>
            <div className="mt-1 text-2xl font-black tracking-tight">A Taça</div>
            <div className="mt-1 text-xs text-muted-foreground">Eliminatórias disputadas nas jornadas {GAME_CONFIG.cupRounds.join(", ")}.</div>
          </div>
          {cup.winnerId !== null && state.teams[cup.winnerId] && (
            <div className="flex items-center gap-3 rounded-lg border border-amber-500/40 bg-amber-500/10 px-3 py-2 shadow-sm">
              <span className="text-3xl">🏆</span>
              <div>
                <div className="text-[10px] font-bold uppercase tracking-wider text-amber-700 dark:text-amber-300">Ergueu a Taça</div>
                <TeamIdentity team={state.teams[cup.winnerId] as Team} bold />
              </div>
            </div>
          )}
          {cup.winnerId === null && currentRoundIndex >= 0 && (
            <div className="rounded-md border border-amber-500/40 bg-amber-500/10 px-3 py-2">
              <div className="text-[10px] font-bold uppercase tracking-wider text-amber-700 dark:text-amber-300">Em disputa</div>
              <div className="text-sm font-bold">{cup.rounds[currentRoundIndex]?.name}</div>
            </div>
          )}
        </div>
        <div className="relative mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-amber-500/20 pt-2 text-[10px] text-muted-foreground">
          <span className="inline-flex items-center gap-1"><i className="h-2 w-2 rounded-full bg-amber-500" /> Apurado</span>
          <span className="inline-flex items-center gap-1"><i className="h-2 w-2 rounded-full bg-muted-foreground/40" /> Eliminado</span>
          <span className="ml-auto">Passa o cursor sobre uma equipa para seguir o seu percurso</span>
        </div>
      </div>

      {displayedRounds.map(({ round, index }) => {
        const isCurrent = index === currentRoundIndex;
        const isComplete = round.ties.every((tie) => tie.winnerId !== null);
        return (
          <section key={index} className={`overflow-hidden rounded-xl border ${isCurrent ? "border-amber-500/60 bg-amber-500/[0.035] shadow-sm shadow-amber-500/5" : "border-border bg-card"}`}>
            <div className={`flex flex-wrap items-center justify-between gap-2 border-b px-4 py-2.5 ${isCurrent ? "border-amber-500/30 bg-amber-500/10" : "border-border bg-background/30"}`}>
              <div className="flex items-center gap-2">
                <span className={`h-2 w-2 rounded-full ${isCurrent ? "bg-amber-500 shadow-[0_0_0_3px_rgba(245,158,11,0.15)]" : isComplete ? "bg-muted-foreground/40" : "bg-primary/60"}`} />
                <h3 className="text-sm font-black tracking-wide">{round.name}</h3>
              </div>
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
                const userOutcome = mine && tie.winnerId !== null
                  ? tie.winnerId === state.userTeamId
                    ? tie.penalties ? "Apurou-se nos penáltis" : "Apurou-se"
                    : tie.penalties ? "Eliminado nos penáltis" : "Eliminado"
                  : null;
                const teamButton = (team: Team, side: "home" | "away", won: boolean) => {
                  const isUser = team.id === state.userTeamId;
                  const identity = <span className={`flex min-w-0 items-center gap-2 ${side === "away" ? "flex-row-reverse text-right" : ""} ${won ? "font-black" : "font-medium"} ${tie.winnerId !== null && !won ? "opacity-45 grayscale" : ""}`}>
                    <TeamBadge team={team} size={26} />
                    <span className="min-w-0 truncate">{team.name}</span>
                    {won && <span className="text-[10px] text-amber-500" aria-label="Apurado">●</span>}
                  </span>;
                  return isUser ? identity : (
                    <button type="button" className={`min-w-0 rounded-md px-1 py-1 text-left transition-colors hover:bg-amber-500/10 focus:outline-none focus:ring-2 focus:ring-amber-500/50 ${side === "away" ? "text-right" : ""}`} onClick={() => setViewTeamId(team.id)} onMouseEnter={() => setHighlightTeamId(team.id)} onMouseLeave={clearHighlight} onFocus={() => setHighlightTeamId(team.id)} onBlur={clearHighlight} title={`Ver plantel de ${team.name} · realçar percurso`}>
                      {identity}
                    </button>
                  );
                };
                return (
                  <div key={j} onMouseEnter={() => setHighlightTeamId((current) => current)} onMouseLeave={clearHighlight} className={`relative rounded-lg border p-2.5 transition-all duration-200 ${pathMatch ? "border-amber-500 bg-amber-500/10 shadow-md shadow-amber-500/10 scale-[1.01]" : mine ? "border-primary/30 bg-primary/[0.045]" : "border-border/70 bg-background/35"} ${dimmed ? "opacity-30" : "opacity-100"}`}>
                    <div className="grid grid-cols-[minmax(0,1fr)_54px_minmax(0,1fr)] items-center gap-1.5">
                      {teamButton(h, "home", homeWon)}
                      <div className="text-center">
                        <div className={`font-mono-num text-sm font-black ${tie.penalties ? "text-amber-600 dark:text-amber-400" : ""}`}>{score}</div>
                        {tie.penalties && <div className="mt-0.5 text-[8px] font-black uppercase tracking-wider text-amber-600 dark:text-amber-400">Pen.</div>}
                      </div>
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
      {viewTeamId !== null && state.teams[viewTeamId] && (
        <TeamSquadModal state={state} team={state.teams[viewTeamId] as Team} onClose={() => setViewTeamId(null)} />
      )}
    </div>
  );
}

function History({ state }: { state: GameState }) {
  const history = state.history;
  if (!history.length)
    return <div className={card}>Ainda não terminaste nenhuma época.</div>;

  const trophies = history.flatMap((h) => {
    const items: { key: string; icon: string; title: string; season: string; club: string; clubId?: number; kind: string }[] = [];
    const leagueChampion = h.leagueChampion ?? (h.division === 1 && h.position === 1);
    const cupWinner = h.cupWinner ?? h.note.includes("Taça");
    const promoted = h.promoted ?? h.note.includes("Subiu");

    if (leagueChampion) {
      items.push({
        key: `${h.season}-league-${h.clubId ?? h.club}`,
        icon: "🏆",
        title: "Campeão da 1.ª Divisão",
        season: h.season,
        club: h.club,
        clubId: h.clubId,
        kind: "league",
      });
    }
    if (cupWinner) {
      items.push({
        key: `${h.season}-cup-${h.clubId ?? h.club}`,
        icon: "🏆",
        title: "Vencedor da Taça",
        season: h.season,
        club: h.club,
        clubId: h.clubId,
        kind: "cup",
      });
    }
    if (promoted) {
      items.push({
        key: `${h.season}-promotion-${h.clubId ?? h.club}`,
        icon: "🥇",
        title: `Subida da Divisão ${h.division}`,
        season: h.season,
        club: h.club,
        clubId: h.clubId,
        kind: "promotion",
      });
    }
    return items;
  });

  const clubStats = new Map<string, { club: string; clubId?: number; trophies: number; seasons: number }>();
  for (const h of history) {
    const key = String(h.clubId ?? h.club);
    const current = clubStats.get(key) ?? { club: h.club, clubId: h.clubId, trophies: 0, seasons: 0 };
    current.seasons += 1;
    current.trophies += Number(h.leagueChampion ?? (h.division === 1 && h.position === 1));
    current.trophies += Number(h.cupWinner ?? h.note.includes("Taça"));
    current.trophies += Number(h.promoted ?? h.note.includes("Subiu"));
    clubStats.set(key, current);
  }
  const mostSuccessfulClub = [...clubStats.values()]
    .sort((a, b) => b.trophies - a.trophies || b.seasons - a.seasons)[0];

  return (
    <div className="space-y-4">
      <div className={card}>
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <div className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Sala de Troféus</div>
            <div className="mt-1 text-2xl font-black">A tua carreira</div>
          </div>
          <div className="text-sm text-muted-foreground">
            {trophies.length} {trophies.length === 1 ? "troféu" : "troféus"} · {history.length} {history.length === 1 ? "época" : "épocas"}
          </div>
        </div>

        {trophies.length ? (
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {trophies.map((t) => {
              const trophyTeam = t.clubId ? state.teams[t.clubId] as Team | undefined : undefined;
              return (
                <div
                  key={t.key}
                  className={`relative overflow-hidden rounded-xl border p-4 text-center ${
                    t.kind === "league"
                      ? "border-yellow-500/40 bg-yellow-500/10"
                      : t.kind === "cup"
                        ? "border-slate-400/50 bg-slate-400/10"
                        : "border-primary/30 bg-primary/10"
                  }`}
                >
                  <div className="text-5xl leading-none">{t.icon}</div>
                  <div className="mt-2 font-black">{t.title}</div>
                  <div className="mt-1 text-xs font-semibold text-muted-foreground">{t.season}</div>
                  <div className="mt-2 flex items-center justify-center gap-2 text-sm font-semibold">
                    {trophyTeam ? <TeamBadge team={trophyTeam} size={24} /> : null}
                    <span>{t.club}</span>
                  </div>
                </div>
              );            })}
          </div>
        ) : (
          <div className="mt-4 rounded-md border border-dashed border-border p-5 text-center text-sm text-muted-foreground">
            Ainda não conquistaste troféus. A tua vitrina está à espera do primeiro título. 🏆
          </div>
        )}
      </div>

      <div className={`${card} grid gap-3 sm:grid-cols-3`}>
        <div className="rounded-md border border-border bg-card p-3 text-center">
          <div className="text-xs uppercase text-muted-foreground">Total de troféus</div>
          <div className="mt-1 text-2xl font-black text-primary">{trophies.length}</div>
        </div>
        <div className="rounded-md border border-border bg-card p-3 text-center">
          <div className="text-xs uppercase text-muted-foreground">Épocas disputadas</div>
          <div className="mt-1 text-2xl font-black">{history.length}</div>
        </div>
        <div className="rounded-md border border-border bg-card p-3 text-center">
          <div className="text-xs uppercase text-muted-foreground">Maior sucesso</div>
          <div className="mt-1 flex items-center justify-center gap-2 text-sm font-bold">
            {mostSuccessfulClub?.clubId && state.teams[mostSuccessfulClub.clubId] ? (
              <TeamBadge team={state.teams[mostSuccessfulClub.clubId] as Team} size={24} />
            ) : null}
            <span>{mostSuccessfulClub?.club ?? "—"}</span>
          </div>
          {mostSuccessfulClub && (
            <div className="mt-1 text-xs text-muted-foreground">
              {mostSuccessfulClub.trophies} {mostSuccessfulClub.trophies === 1 ? "troféu" : "troféus"}
            </div>
          )}
        </div>
      </div>

      <div className={card}>
        <div className="mb-3 font-semibold">Histórico de épocas</div>
        <table className="w-full text-sm">
          <thead className="text-left text-xs text-muted-foreground">
            <tr><th>Época</th><th>Clube</th><th>Divisão</th><th>Posição</th><th>Pts</th><th>Nota</th></tr>
          </thead>
          <tbody>
            {history.map((h, i) => (
              <tr key={i} className="border-t border-border">
                <td className="py-1.5">{h.season}</td>
                <td>
                  <span className="inline-flex items-center gap-2 font-semibold">
                    {h.clubId && state.teams[h.clubId] ? <TeamBadge team={state.teams[h.clubId] as Team} size={22} /> : null}
                    {h.club ?? "—"}
                  </span>
                </td>
                <td>{h.division}</td>
                <td>{h.position}.º</td>
                <td>{h.points}</td>
                <td>{h.note}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}function CelebrationPopup({ state }: { state: GameState }) {
  const { dismissCelebration } = useGame();
  const celebration = state.celebration;
  if (!celebration) return null;
  const team = state.teams[celebration.teamId] as Team;
  const title =
    celebration.type === "double"
      ? "DOBRADINHA!"
      : celebration.type === "league"
        ? "CAMPEÕES!"
        : celebration.type === "cup"
          ? "VENCEDORES DA TAÇA!"
          : "SUBIDA DE DIVISÃO!";
  const celebratesTitle = celebration.type === "league" || celebration.type === "cup" || celebration.type === "double";
  const confettiColors = ["#f5c542", "#f97316", "#22c55e", "#3b82f6", "#ec4899", "#a78bfa"];

  return (
    <div className="game-modal-backdrop fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/70 p-4">
      {celebratesTitle && (
        <>
          <style>{`
            @keyframes trophy-confetti-fall {
              0% { transform: translate3d(0,-12vh,0) rotate(0deg); opacity: 0; }
              10% { opacity: 1; }
              100% { transform: translate3d(var(--confetti-drift),110vh,0) rotate(var(--confetti-spin)); opacity: 0.9; }
            }
            @media (prefers-reduced-motion: reduce) {
              .trophy-confetti { animation: none !important; display: none; }
            }
          `}</style>
          <div className="pointer-events-none fixed inset-0 z-[1] overflow-hidden" aria-hidden="true">
            {Array.from({ length: 42 }, (_, i) => (
              <span
                key={i}
                className="trophy-confetti absolute top-0 h-2.5 w-1.5 rounded-[1px]"
                style={{
                  left: `${(i * 47 + 9) % 100}%`,
                  backgroundColor: confettiColors[i % confettiColors.length],
                  animation: `trophy-confetti-fall ${2.6 + (i % 7) * 0.22}s linear ${(i % 11) * 0.17}s infinite`,
                  ["--confetti-drift" as string]: `${(i % 2 ? 1 : -1) * (18 + (i % 5) * 9)}px`,
                  ["--confetti-spin" as string]: `${(i % 2 ? 1 : -1) * (360 + (i % 4) * 180)}deg`,
                } as React.CSSProperties}
              />
            ))}
          </div>
        </>
      )}
      <div className="game-modal-panel relative z-[2] mt-8 max-h-[calc(100dvh-4rem)] w-full max-w-md overflow-y-auto rounded-xl border border-primary bg-card p-6 text-center shadow-2xl">
        <div className="text-5xl">{celebration.type === "double" ? "🏆🏆" : celebration.type === "promotion" ? "⬆️🏆" : "🏆"}</div>
        <div className="mt-3 text-2xl font-black tracking-wide text-primary">{title}</div>
        <div className="mt-2 text-lg font-semibold">{team?.name}</div>
        <div className="mt-1 text-sm text-muted-foreground">{celebration.season}</div>
        <div className="mt-4 space-y-1 text-sm">
          {(celebration.type === "league" || celebration.type === "double") && <div>🏆 Campeão da Liga</div>}
          {(celebration.type === "cup" || celebration.type === "double") && <div>🏆 Vencedor da Taça</div>}
          {celebration.type === "promotion" && <div>⬆️ Subida de divisão</div>}
        </div>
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
    const phaseElapsed = Math.min(10000, elapsedMs);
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
    const phaseElapsed = Math.min(10000, elapsedMs);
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
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background: `linear-gradient(90deg, ${home.primaryColor} 0%, ${home.primaryColor} 18%, #10251B 50%, ${away.primaryColor} 82%, ${away.primaryColor} 100%)`,
          }}
          aria-hidden="true"
        />
        <div className="relative z-10">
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

          <StartingLineups home={home} away={away} state={state} onPlayerClick={onPlayerClick} />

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
  const phaseElapsed = Math.min(10000, elapsedMs);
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
    goals: sum.goals + item.goalsLeague + item.goalsCup,
    yellowCards: sum.yellowCards + (item.yellowCards ?? 0),
    redCards: sum.redCards + (item.redCards ?? 0),
  }), { appearances: 0, goals: 0, yellowCards: 0, redCards: 0 });

  return createPortal(
    <div className="game-modal-backdrop fixed inset-0 z-[70] flex items-start justify-center overflow-y-auto bg-black/70 p-4" role="dialog" aria-modal="true" aria-label={`Ficha de ${player.name}`} onClick={onClose}>
      <div className="game-modal-panel max-h-[calc(100dvh-2rem)] w-full max-w-xl overflow-y-auto rounded-xl border border-border bg-card p-4 shadow-2xl sm:p-5" onClick={(event) => event.stopPropagation()}>
        <div
          className="relative -mx-4 -mt-4 mb-4 overflow-hidden rounded-t-xl border-b border-white/15 px-4 py-4 sm:-mx-5 sm:-mt-5 sm:px-5"
          style={{
            background: currentTeam
              ? `linear-gradient(110deg, ${currentTeam.primaryColor} 0%, ${currentTeam.primaryColor} 38%, ${currentTeam.secondaryColor} 100%)`
              : "linear-gradient(110deg, #26352c 0%, #17251d 100%)",
          }}
        >
          <div className="absolute inset-0 bg-black/20" />
          <div className="relative flex items-start justify-between gap-3 text-white drop-shadow-[0_2px_3px_rgba(0,0,0,0.65)]">
            <div className="flex min-w-0 items-center gap-3">
              <Flag code={player.nationality} size={28} />
              <div className="min-w-0">
                <div className="font-club-name text-2xl font-semibold leading-none tracking-tight sm:text-3xl">{player.name}</div>
                <div className="mt-1.5 text-sm font-medium text-white/85">{player.position} · Rating {player.rating} · Valor {formatMoney(player.transferValue)}</div>
              </div>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              {currentTeam && (
                <div className="flex flex-col items-center gap-1 text-center">
                  <TeamBadge team={currentTeam} size={42} />
                  <span className="max-w-24 truncate text-xs font-semibold text-white/90">{currentTeam.name}</span>
                </div>
              )}
              <button className="rounded-md border border-white/20 bg-black/20 px-3 py-2 text-white hover:bg-black/30" onClick={onClose} aria-label="Fechar">✕</button>
            </div>
          </div>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
          <div className="rounded-md border border-border p-3"><div className="text-xs text-muted-foreground">Épocas</div><div className="text-xl font-bold">{new Set(allRecords.map((record) => record.season)).size}</div></div>
          <div className="rounded-md border border-border p-3"><div className="text-xs text-muted-foreground">Presenças</div><div className="text-xl font-bold">{totals.appearances}</div></div>
          <div className="rounded-md border border-border p-3"><div className="text-xs text-muted-foreground">⚽ Golos</div><div className="text-xl font-bold">{totals.goals}</div></div>
          <div className="rounded-md border border-border p-3"><div className="text-xs text-muted-foreground">🟨 Amarelos</div><div className="text-xl font-bold">{totals.yellowCards}</div></div>
          <div className="rounded-md border border-border p-3"><div className="text-xs text-muted-foreground">🟥 Vermelhos</div><div className="text-xl font-bold">{totals.redCards}</div></div>
          <div className="rounded-md border border-border p-3"><div className="text-xs text-muted-foreground">⚽ Golos/jogo</div><div className="text-xl font-bold">{totals.appearances ? (totals.goals / totals.appearances).toLocaleString("pt-PT", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : "—"}</div></div>
          <div className="rounded-md border border-border p-3"><div className="text-xs text-muted-foreground">🟨 Amarelos/jogo</div><div className="text-xl font-bold">{totals.appearances ? (totals.yellowCards / totals.appearances).toLocaleString("pt-PT", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : "—"}</div></div>
          <div className="rounded-md border border-border p-3"><div className="text-xs text-muted-foreground">🟥 Vermelhos/jogo</div><div className="text-xl font-bold">{totals.appearances ? (totals.redCards / totals.appearances).toLocaleString("pt-PT", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : "—"}</div></div>
        </div>
        <div className="mt-5 font-semibold">Histórico de carreira</div>
        {allRecords.length ? (
          <div className="mt-2 overflow-x-auto">
            <table className="w-full min-w-[350px] text-sm">
              <thead className="text-left text-xs text-muted-foreground"><tr><th className="py-1">Época</th><th>Clube</th><th className="text-right">J</th><th className="text-right">⚽</th><th className="text-right">🟨</th><th className="text-right">🟥</th></tr></thead>
              <tbody>{allRecords.map((record, index) => {
                const club = record.teamId === null ? undefined : state.teams[record.teamId];
                return (
                  <tr key={`${record.season}-${index}`} className="border-t border-border">
                    <td className="py-2 font-mono-num whitespace-nowrap">{record.season}</td>
                    <td><span className="inline-flex min-w-0 items-center gap-1.5"><Flag code={club?.country ?? "POR"} size={15} /><span className="truncate">{record.teamName}</span></span></td>
                    <td className="text-right font-mono-num">{record.appearances}</td>
                    <td className="text-right font-mono-num">{record.goalsLeague + record.goalsCup}</td>
                    <td className="text-right font-mono-num">{record.yellowCards ?? 0}</td>
                    <td className="text-right font-mono-num">{record.redCards ?? 0}</td>
                  </tr>
                );
              })}</tbody>
            </table>
          </div>
        ) : <p className="mt-2 text-sm text-muted-foreground">Ainda não há épocas concluídas registadas.</p>}
        <div className="mt-3 text-xs text-muted-foreground">Os jogos incluem Liga e Taça. As presenças contam sempre que o jogador entra em campo.</div>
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
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="font-semibold">Calendário</div>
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
  const [pos, setPos] = useState<Position | "ALL">("ALL");
  const [search, setSearch] = useState("");
  const [minRating, setMinRating] = useState("");
  const [maxValue, setMaxValue] = useState("");
  const [maxPrice, setMaxPrice] = useState(true);
  const [marketSeed] = useState(() => Math.random());
  const [marketPage, setMarketPage] = useState(0);
  useEffect(() => setMarketPage(0), [pos, search, minRating, maxValue, maxPrice]);
  const team = userTeam(state);
  const marketOpen = [1, 2, 3, 4, 10, 11].includes(state.round);
  const proposals = state.transferProposals ?? [];
  const transferRecords = [...(state.transferHistory ?? [])].reverse();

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

    // Sem filtros, apresenta uma montra aleatória e estável de 40 jogadores.
    // Qualquer pesquisa/filtro explícito consulta o universo completo.
    const hasExplicitFilter = Boolean(
      query || pos !== "ALL" || minRating !== "" || maxValue !== "" || !maxPrice,
    );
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

  const mine = sortSquad(getPlayers(team.playerIds, state.players));
  const pageSize = 10;
  const totalPages = Math.max(1, Math.ceil(market.length / pageSize));
  const currentPage = Math.min(marketPage, totalPages - 1);
  const pagePlayers = market.slice(currentPage * pageSize, (currentPage + 1) * pageSize);
  return (
    <>
      {proposals.map((proposal) => {
        const player = state.players[proposal.playerId];
        const seller = state.teams[proposal.sellerTeamId];
        if (!player || !seller || proposal.counterAmount === undefined) return null;
        return (
          <div key={proposal.playerId} className={`${card} mb-3 flex flex-wrap items-center justify-between gap-3`}>
            <div className="text-sm"><b>{seller.name}</b> contrapõe <b className="text-primary">{formatMoney(proposal.counterAmount)}</b> por {player.name} (proposta inicial: {formatMoney(proposal.amount)})</div>
            <div className="flex gap-2"><button className={btn} onClick={() => acceptCounter(player.id)}>Aceitar</button><button className={btn2} onClick={() => rejectCounter(player.id)}>Recusar</button></div>
          </div>
        );
      })}
      <div className={`${card} mb-4 overflow-hidden`}>
        <div className="mb-2 flex items-center justify-between gap-3">
          <div className="font-semibold">Histórico de transferências</div>
          {transferRecords.length > 1 && <span className="text-[10px] uppercase tracking-wider text-muted-foreground">Mercado em movimento</span>}
        </div>
        {transferRecords.length ? (
          <div className="transfer-ticker relative overflow-hidden" aria-label="Histórico recente de transferências; faixa em movimento contínuo">
            <style>{`
              @keyframes transferTicker { from { transform: translateX(0); } to { transform: translateX(-50%); } }
              .transfer-ticker-track { display: flex; width: max-content; animation: transferTicker 48s linear infinite; }
              .transfer-ticker:hover .transfer-ticker-track, .transfer-ticker:focus-within .transfer-ticker-track { animation-play-state: paused; }
              @media (prefers-reduced-motion: reduce) { .transfer-ticker-track { animation: none; } }
            `}</style>
            <div className="transfer-ticker-track">
              {[0, 1].map((copy) => (
                <div key={copy} className="flex shrink-0 items-center">
                  {transferRecords.slice(0, 20).map((record, i) => {
                    const from = state.teams[record.fromTeamId];
                    const to = state.teams[record.toTeamId];
                    return (
                      <div key={`${copy}-${record.seasonYear}-${record.round}-${record.playerId}-${i}`} className="mx-2 flex shrink-0 items-center gap-2 rounded-md border border-border/70 bg-background/50 px-3 py-2 text-xs">
                        <span className="max-w-36 truncate font-semibold" title={record.playerName}>{record.playerName}</span>
                        <span className="flex items-center gap-1.5 text-muted-foreground">
                          {from ? <><TeamBadge team={from} size={18} /><span className="max-w-28 truncate">{from.name}</span></> : "Clube"}
                        </span>
                        <span className="text-primary">→</span>
                        <span className="flex items-center gap-1.5 text-muted-foreground">
                          {to ? <><TeamBadge team={to} size={18} /><span className="max-w-28 truncate">{to.name}</span></> : "Clube"}
                        </span>
                        <span className="whitespace-nowrap font-mono-num font-bold">{formatMoney(record.amount)}</span>
                        {record.counteroffered && <span className="whitespace-nowrap text-[10px] text-muted-foreground">Contraproposta</span>}
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        ) : <p className="text-xs text-muted-foreground">Ainda não há transferências registadas nesta carreira.</p>}
      </div>
      <div className="grid items-stretch gap-4 lg:grid-cols-2">
      <div className={`${card} flex flex-col`}>        <div className="mb-2 flex flex-wrap items-center justify-between gap-2"><span className="font-semibold">Mercado</span><span className={`text-xs ${marketOpen ? "text-green-600" : "text-muted-foreground"}`}>{marketOpen ? "Janela aberta" : "Mercado fechado"}</span></div>
        <div className="mb-3 space-y-2">
          <input
            className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm"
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
          <div className="flex flex-wrap items-center gap-2">
            <label className="flex items-center gap-1 text-xs text-muted-foreground">
              Rating ≥
              <input
                type="number"
                min="0"
                max="100"
                className="w-16 rounded-md border border-border bg-background px-2 py-1 text-sm text-foreground"
                value={minRating}
                onChange={(e) => setMinRating(e.target.value)}
              />
            </label>
            <label className="flex items-center gap-1 text-xs text-muted-foreground">
              Valor ≤
              <input
                type="number"
                min="0"
                className="w-28 rounded-md border border-border bg-background px-2 py-1 text-sm text-foreground"
                placeholder="€"
                value={maxValue}
                onChange={(e) => setMaxValue(e.target.value)}
              />
            </label>
            <label className="flex items-center gap-1 text-xs">
              <input type="checkbox" checked={maxPrice} onChange={(e) => setMaxPrice(e.target.checked)} />
              Só os que posso pagar
            </label>
            <button
              className={btn2}
              onClick={() => {
                setSearch("");
                setMinRating("");
                setMaxValue("");
                setPos("ALL");
              }}
            >
              Limpar filtros
            </button>
          </div>
        </div>
        <div className="flex-1">
          <table className="w-full table-fixed text-sm">
          <thead className="text-left text-xs text-muted-foreground">
            <tr>
              <th className="pr-3">Pos.</th>
              <th className="w-[38%] pr-2">Jogador / Clube</th>
              <th className="text-left">Rating</th>
              <th className="text-right">Valor</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {pagePlayers.map(({ player, teamId }) => (
              <tr key={player.id} className="border-t border-border">
                <td className="py-1.5 pr-3 font-mono-num text-xs">{player.position}</td>
                                <td className="pr-2">
                  <div className="min-w-0">
                    <div className="flex min-w-0 items-center gap-2">
                      <Flag code={player.nationality} size={16} />
                      <button type="button" className="truncate text-left font-medium hover:underline" onClick={() => onPlayerClick(player.id)}>{player.name}</button>
                    </div>
                    <div className="mt-0.5 flex min-w-0 items-center gap-2 text-xs text-muted-foreground">
                      {teamId ? (
                        <>
                          <TeamBadge team={state.teams[teamId] as Team} size={16} />
                          <span className="truncate">{state.teams[teamId]?.name}</span>
                        </>
                      ) : "Livre"}
                    </div>
                  </div>
                </td>
                <td className="text-left font-mono-num">{player.rating}</td>
                <td className="text-right font-mono-num text-xs">{formatMoney(player.transferValue)}</td>
                <td className="pl-2 text-right">
                  {teamId ? <button className={btn2} disabled={!marketOpen} onClick={() => { const raw = window.prompt(`Proposta por ${player.name} (referência: ${formatMoney(player.transferValue)})`, String(player.transferValue)); if (raw !== null) { const amount = Number(raw.replace(/[^0-9]/g, "")); if (amount > 0) propose(player.id, amount); } }}>Propor</button> : <button className={btn2} disabled={!marketOpen} onClick={() => buy(player.id)}>Comprar</button>}
                </td>
              </tr>
            ))}
          </tbody>
          </table>
        </div>
        <div className="mt-3 flex items-center justify-between border-t border-border pt-3 text-xs">
          <span className="text-muted-foreground">
            {market.length === 0 ? "Nenhum jogador encontrado" : `A mostrar ${currentPage * pageSize + 1}–${Math.min((currentPage + 1) * pageSize, market.length)} de ${market.length}`}
          </span>
          <div className="flex items-center gap-1">
            <button className={btn2} disabled={currentPage === 0} onClick={() => setMarketPage((p) => Math.max(0, p - 1))}>Anterior</button>
            <span className="px-2 text-muted-foreground">{currentPage + 1}/{totalPages}</span>
            <button className={btn2} disabled={currentPage >= totalPages - 1} onClick={() => setMarketPage((p) => Math.min(totalPages - 1, p + 1))}>Seguinte</button>
          </div>
        </div>
      </div>
      <div className={card}>
        <div className="mb-2 font-semibold">O meu plantel ({mine.length})</div>
        <table className="w-full text-sm">
          <tbody>
            {mine.map((p) => (
              <tr key={p.id} className="border-t border-border">
                <td className="py-1.5 font-mono-num text-xs">{p.position}</td>
                <td>
                  <span className="inline-flex items-center gap-1">
                    <Flag code={p.nationality} size={16} />
                    <button type="button" className="text-left hover:underline" onClick={() => onPlayerClick(p.id)}>{p.name}</button>
                  </span>
                </td>
                <td className="text-right font-mono-num">{p.rating}</td>
                <td className="text-right font-mono-num text-xs">{formatMoney(p.transferValue)}</td>
                <td className="pl-2 text-right">
                  <button className={btn2} onClick={() => sell(p.id)}>Vender</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      </div>
    </>
  );
}

function CupView({ state }: { state: GameState }) {
  const cup = state.cup;
  const [viewTeamId, setViewTeamId] = useState<number | null>(null);
  const [highlightTeamId, setHighlightTeamId] = useState<number | null>(null);
  const currentRoundIndex = cup.rounds.findIndex((round) => round.ties.some((tie) => tie.winnerId === null));
  const displayedRounds = [...cup.rounds].map((round, index) => ({ round, index })).reverse();
  const clearHighlight = () => setHighlightTeamId(null);

  return (
    <div className="space-y-4">
      <div className="relative overflow-hidden rounded-xl border border-amber-500/30 bg-gradient-to-br from-amber-500/10 via-card to-card p-4">
        <div className="pointer-events-none absolute -right-5 -top-8 text-8xl opacity-[0.08]" aria-hidden="true">🏆</div>
        <div className="relative flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="text-[10px] font-black uppercase tracking-[0.24em] text-amber-600 dark:text-amber-400">Competição a eliminar</div>
            <div className="mt-1 text-2xl font-black tracking-tight">A Taça</div>
            <div className="mt-1 text-xs text-muted-foreground">Eliminatórias disputadas nas jornadas {GAME_CONFIG.cupRounds.join(", ")}.</div>
          </div>
          {cup.winnerId !== null && state.teams[cup.winnerId] && (
            <div className="flex items-center gap-3 rounded-lg border border-amber-500/40 bg-amber-500/10 px-3 py-2 shadow-sm">
              <span className="text-3xl">🏆</span>
              <div>
                <div className="text-[10px] font-bold uppercase tracking-wider text-amber-700 dark:text-amber-300">Ergueu a Taça</div>
                <TeamIdentity team={state.teams[cup.winnerId] as Team} bold />
              </div>
            </div>
          )}
          {cup.winnerId === null && currentRoundIndex >= 0 && (
            <div className="rounded-md border border-amber-500/40 bg-amber-500/10 px-3 py-2">
              <div className="text-[10px] font-bold uppercase tracking-wider text-amber-700 dark:text-amber-300">Em disputa</div>
              <div className="text-sm font-bold">{cup.rounds[currentRoundIndex]?.name}</div>
            </div>
          )}
        </div>
        <div className="relative mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-amber-500/20 pt-2 text-[10px] text-muted-foreground">
          <span className="inline-flex items-center gap-1"><i className="h-2 w-2 rounded-full bg-amber-500" /> Apurado</span>
          <span className="inline-flex items-center gap-1"><i className="h-2 w-2 rounded-full bg-muted-foreground/40" /> Eliminado</span>
          <span className="ml-auto">Passa o cursor sobre uma equipa para seguir o seu percurso</span>
        </div>
      </div>

      {displayedRounds.map(({ round, index }) => {
        const isCurrent = index === currentRoundIndex;
        const isComplete = round.ties.every((tie) => tie.winnerId !== null);
        return (
          <section key={index} className={`overflow-hidden rounded-xl border ${isCurrent ? "border-amber-500/60 bg-amber-500/[0.035] shadow-sm shadow-amber-500/5" : "border-border bg-card"}`}>
            <div className={`flex flex-wrap items-center justify-between gap-2 border-b px-4 py-2.5 ${isCurrent ? "border-amber-500/30 bg-amber-500/10" : "border-border bg-background/30"}`}>
              <div className="flex items-center gap-2">
                <span className={`h-2 w-2 rounded-full ${isCurrent ? "bg-amber-500 shadow-[0_0_0_3px_rgba(245,158,11,0.15)]" : isComplete ? "bg-muted-foreground/40" : "bg-primary/60"}`} />
                <h3 className="text-sm font-black tracking-wide">{round.name}</h3>
              </div>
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
                const userOutcome = mine && tie.winnerId !== null
                  ? tie.winnerId === state.userTeamId
                    ? tie.penalties ? "Apurou-se nos penáltis" : "Apurou-se"
                    : tie.penalties ? "Eliminado nos penáltis" : "Eliminado"
                  : null;
                const teamButton = (team: Team, side: "home" | "away", won: boolean) => {
                  const isUser = team.id === state.userTeamId;
                  const identity = <span className={`flex min-w-0 items-center gap-2 ${side === "away" ? "flex-row-reverse text-right" : ""} ${won ? "font-black" : "font-medium"} ${tie.winnerId !== null && !won ? "opacity-45 grayscale" : ""}`}>
                    <TeamBadge team={team} size={26} />
                    <span className="min-w-0 truncate">{team.name}</span>
                    {won && <span className="text-[10px] text-amber-500" aria-label="Apurado">●</span>}
                  </span>;
                  return isUser ? identity : (
                    <button type="button" className={`min-w-0 rounded-md px-1 py-1 text-left transition-colors hover:bg-amber-500/10 focus:outline-none focus:ring-2 focus:ring-amber-500/50 ${side === "away" ? "text-right" : ""}`} onClick={() => setViewTeamId(team.id)} onMouseEnter={() => setHighlightTeamId(team.id)} onMouseLeave={clearHighlight} onFocus={() => setHighlightTeamId(team.id)} onBlur={clearHighlight} title={`Ver plantel de ${team.name} · realçar percurso`}>
                      {identity}
                    </button>
                  );
                };
                return (
                  <div key={j} onMouseEnter={() => setHighlightTeamId((current) => current)} onMouseLeave={clearHighlight} className={`relative rounded-lg border p-2.5 transition-all duration-200 ${pathMatch ? "border-amber-500 bg-amber-500/10 shadow-md shadow-amber-500/10 scale-[1.01]" : mine ? "border-primary/30 bg-primary/[0.045]" : "border-border/70 bg-background/35"} ${dimmed ? "opacity-30" : "opacity-100"}`}>
                    <div className="grid grid-cols-[minmax(0,1fr)_54px_minmax(0,1fr)] items-center gap-1.5">
                      {teamButton(h, "home", homeWon)}
                      <div className="text-center">
                        <div className={`font-mono-num text-sm font-black ${tie.penalties ? "text-amber-600 dark:text-amber-400" : ""}`}>{score}</div>
                        {tie.penalties && <div className="mt-0.5 text-[8px] font-black uppercase tracking-wider text-amber-600 dark:text-amber-400">Pen.</div>}
                      </div>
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
      {viewTeamId !== null && state.teams[viewTeamId] && (
        <TeamSquadModal state={state} team={state.teams[viewTeamId] as Team} onClose={() => setViewTeamId(null)} />
      )}
    </div>
  );
}

function History({ state }: { state: GameState }) {
  const history = state.history;
  if (!history.length)
    return <div className={card}>Ainda não terminaste nenhuma época.</div>;

  const trophies = history.flatMap((h) => {
    const items: { key: string; icon: string; title: string; season: string; club: string; clubId?: number; kind: string }[] = [];
    const leagueChampion = h.leagueChampion ?? (h.division === 1 && h.position === 1);
    const cupWinner = h.cupWinner ?? h.note.includes("Taça");
    const promoted = h.promoted ?? h.note.includes("Subiu");

    if (leagueChampion) {
      items.push({
        key: `${h.season}-league-${h.clubId ?? h.club}`,
        icon: "🏆",
        title: "Campeão da 1.ª Divisão",
        season: h.season,
        club: h.club,
        clubId: h.clubId,
        kind: "league",
      });
    }
    if (cupWinner) {
      items.push({
        key: `${h.season}-cup-${h.clubId ?? h.club}`,
        icon: "🏆",
        title: "Vencedor da Taça",
        season: h.season,
        club: h.club,
        clubId: h.clubId,
        kind: "cup",
      });
    }
    if (promoted) {
      items.push({
        key: `${h.season}-promotion-${h.clubId ?? h.club}`,
        icon: "🥇",
        title: `Subida da Divisão ${h.division}`,
        season: h.season,
        club: h.club,
        clubId: h.clubId,
        kind: "promotion",
      });
    }
    return items;
  });

  const clubStats = new Map<string, { club: string; clubId?: number; trophies: number; seasons: number }>();
  for (const h of history) {
    const key = String(h.clubId ?? h.club);
    const current = clubStats.get(key) ?? { club: h.club, clubId: h.clubId, trophies: 0, seasons: 0 };
    current.seasons += 1;
    current.trophies += Number(h.leagueChampion ?? (h.division === 1 && h.position === 1));
    current.trophies += Number(h.cupWinner ?? h.note.includes("Taça"));
    current.trophies += Number(h.promoted ?? h.note.includes("Subiu"));
    clubStats.set(key, current);
  }
  const mostSuccessfulClub = [...clubStats.values()]
    .sort((a, b) => b.trophies - a.trophies || b.seasons - a.seasons)[0];

  return (
    <div className="space-y-4">
      <div className={card}>
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <div className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Sala de Troféus</div>
            <div className="mt-1 text-2xl font-black">A tua carreira</div>
          </div>
          <div className="text-sm text-muted-foreground">
            {trophies.length} {trophies.length === 1 ? "troféu" : "troféus"} · {history.length} {history.length === 1 ? "época" : "épocas"}
          </div>
        </div>

        {trophies.length ? (
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {trophies.map((t) => {
              const trophyTeam = t.clubId ? state.teams[t.clubId] as Team | undefined : undefined;
              return (
                <div
                  key={t.key}
                  className={`relative overflow-hidden rounded-xl border p-4 text-center ${
                    t.kind === "league"
                      ? "border-yellow-500/40 bg-yellow-500/10"
                      : t.kind === "cup"
                        ? "border-slate-400/50 bg-slate-400/10"
                        : "border-primary/30 bg-primary/10"
                  }`}
                >
                  <div className="text-5xl leading-none">{t.icon}</div>
                  <div className="mt-2 font-black">{t.title}</div>
                  <div className="mt-1 text-xs font-semibold text-muted-foreground">{t.season}</div>
                  <div className="mt-2 flex items-center justify-center gap-2 text-sm font-semibold">
                    {trophyTeam ? <TeamBadge team={trophyTeam} size={24} /> : null}
                    <span>{t.club}</span>
                  </div>
                </div>
              );            })}
          </div>
        ) : (
          <div className="mt-4 rounded-md border border-dashed border-border p-5 text-center text-sm text-muted-foreground">
            Ainda não conquistaste troféus. A tua vitrina está à espera do primeiro título. 🏆
          </div>
        )}
      </div>

      <div className={`${card} grid gap-3 sm:grid-cols-3`}>
        <div className="rounded-md border border-border bg-card p-3 text-center">
          <div className="text-xs uppercase text-muted-foreground">Total de troféus</div>
          <div className="mt-1 text-2xl font-black text-primary">{trophies.length}</div>
        </div>
        <div className="rounded-md border border-border bg-card p-3 text-center">
          <div className="text-xs uppercase text-muted-foreground">Épocas disputadas</div>
          <div className="mt-1 text-2xl font-black">{history.length}</div>
        </div>
        <div className="rounded-md border border-border bg-card p-3 text-center">
          <div className="text-xs uppercase text-muted-foreground">Maior sucesso</div>
          <div className="mt-1 flex items-center justify-center gap-2 text-sm font-bold">
            {mostSuccessfulClub?.clubId && state.teams[mostSuccessfulClub.clubId] ? (
              <TeamBadge team={state.teams[mostSuccessfulClub.clubId] as Team} size={24} />
            ) : null}
            <span>{mostSuccessfulClub?.club ?? "—"}</span>
          </div>
          {mostSuccessfulClub && (
            <div className="mt-1 text-xs text-muted-foreground">
              {mostSuccessfulClub.trophies} {mostSuccessfulClub.trophies === 1 ? "troféu" : "troféus"}
            </div>
          )}
        </div>
      </div>

      <div className={card}>
        <div className="mb-3 font-semibold">Histórico de épocas</div>
        <table className="w-full text-sm">
          <thead className="text-left text-xs text-muted-foreground">
            <tr><th>Época</th><th>Clube</th><th>Divisão</th><th>Posição</th><th>Pts</th><th>Nota</th></tr>
          </thead>
          <tbody>
            {history.map((h, i) => (
              <tr key={i} className="border-t border-border">
                <td className="py-1.5">{h.season}</td>
                <td>
                  <span className="inline-flex items-center gap-2 font-semibold">
                    {h.clubId && state.teams[h.clubId] ? <TeamBadge team={state.teams[h.clubId] as Team} size={22} /> : null}
                    {h.club ?? "—"}
                  </span>
                </td>
                <td>{h.division}</td>
                <td>{h.position}.º</td>
                <td>{h.points}</td>
                <td>{h.note}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}