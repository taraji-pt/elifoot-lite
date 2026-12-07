import { GAME_CONFIG } from "@/data/gameConfig";
import { computeStandings } from "./standings";
import type { GameState, SeasonPrize } from "./types";

/** Calcula os prémios de todos os clubes sem alterar o estado da carreira. */
export function calculateSeasonPrizes(state: GameState, promotedTeamIds: number[], climberTeamIds: number[]): SeasonPrize[] {
  const totals = new Map<number, SeasonPrize>();
  const add = (teamId: number, amount: number, award: string) => {
    const current = totals.get(teamId) ?? { teamId, amount: 0, awards: [] };
    current.amount += amount;
    current.awards.push(award);
    totals.set(teamId, current);
  };

  const firstDivision = computeStandings(state.leagues[1] ?? [], Object.values(state.teams).filter((team) => team.division === 1).map((team) => team.id));
  const leagueAwards = [
    { position: 0, amount: GAME_CONFIG.seasonPrizes.firstDivisionChampion, label: "Campeão da 1.ª divisão" },
    { position: 1, amount: GAME_CONFIG.seasonPrizes.firstDivisionRunnerUp, label: "2.º lugar da 1.ª divisão" },
    { position: 2, amount: GAME_CONFIG.seasonPrizes.firstDivisionThird, label: "3.º lugar da 1.ª divisão" },
  ];
  for (const award of leagueAwards) {
    const teamId = firstDivision[award.position]?.teamId;
    if (teamId !== undefined) add(teamId, award.amount, award.label);
  }

  if (state.cup.winnerId !== null && state.teams[state.cup.winnerId]) {
    add(state.cup.winnerId, GAME_CONFIG.seasonPrizes.cupWinner, "Vencedor da Taça");
  }

  const promoted = new Set([...promotedTeamIds, ...climberTeamIds]);
  for (const teamId of promoted) {
    if (state.teams[teamId]) add(teamId, GAME_CONFIG.seasonPrizes.promotion, "Promoção de divisão");
  }

  const scorerTotals = Object.entries(state.scorerStats ?? {}).map(([id, stats]) => ({
    playerId: Number(id),
    goals: (stats.league ?? 0) + (stats.cup ?? 0),
  })).filter((scorer) => scorer.goals > 0);
  const highestGoals = Math.max(0, ...scorerTotals.map((scorer) => scorer.goals));
  if (highestGoals > 0) {
    const topScorers = scorerTotals.filter((scorer) => scorer.goals === highestGoals);
    for (const scorer of topScorers) {
      const club = Object.values(state.teams).find((team) => team.playerIds.includes(scorer.playerId));
      if (club) add(club.id, GAME_CONFIG.seasonPrizes.topScorer, "Melhor marcador");
    }
  }

  return [...totals.values()].sort((a, b) => a.teamId - b.teamId);
}
