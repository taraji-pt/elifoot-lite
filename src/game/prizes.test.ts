import { describe, expect, test } from "bun:test";
import { calculateSeasonPrizes } from "./prizes";
import type { GameState, Team } from "./types";

function team(id: number, division: number, playerIds: number[] = []): Team {
  return {
    id,
    name: `Clube ${id}`,
    country: "POR",
    division,
    rating: 60,
    badge: "",
    primaryColor: "#000000",
    secondaryColor: "#ffffff",
    budget: 1_000_000,
    playerIds,
    lineup: [],
  };
}

function state(): GameState {
  const teams = {
    1: team(1, 1, [101]),
    2: team(2, 1, [102]),
    3: team(3, 1),
    4: team(4, 2, [104]),
    5: team(5, 0),
  };
  return {
    seasonYear: 2026,
    round: 1,
    userTeamId: 1,
    offers: [],
    offersMandatory: false,
    careerOver: false,
    teams,
    players: {},
    freeAgents: [],
    leagues: {
      1: [[
        { homeId: 1, awayId: 2, homeGoals: 2, awayGoals: 0 },
        { homeId: 2, awayId: 3, homeGoals: 1, awayGoals: 0 },
        { homeId: 3, awayId: 1, homeGoals: 0, awayGoals: 1 },
      ]],
    },
    cup: { rounds: [], currentRound: 0, winnerId: 2 },
    match: null,
    history: [],
    scorerStats: {
      102: { league: 8, cup: 2 },
      104: { league: 9, cup: 1 },
    },
    nextPlayerId: 200,
  };
}

describe("prémios de final de época", () => {
  test("atribui prémios de classificação, Taça, promoção e melhor marcador", () => {
    const prizes = calculateSeasonPrizes(state(), [4], [5]);
    expect(prizes).toEqual([
      { teamId: 1, amount: 5_000_000, awards: ["Campeão da 1.ª divisão"] },
      { teamId: 2, amount: 5_000_000, awards: ["2.º lugar da 1.ª divisão", "Vencedor da Taça", "Melhor marcador"] },
      { teamId: 3, amount: 1_500_000, awards: ["3.º lugar da 1.ª divisão"] },
      { teamId: 4, amount: 1_500_000, awards: ["Promoção de divisão", "Melhor marcador"] },
      { teamId: 5, amount: 1_000_000, awards: ["Promoção de divisão"] },
    ]);
  });

  test("não atribui prémio de melhor marcador quando não há golos", () => {
    const game = state();
    game.scorerStats = {};
    const prizes = calculateSeasonPrizes(game, [], []);
    expect(prizes.some((prize) => prize.awards.includes("Melhor marcador"))).toBe(false);
  });

  test("não atribui prémios a clubes inexistentes", () => {
    const prizes = calculateSeasonPrizes(state(), [999], [998]);
    expect(prizes.some((prize) => prize.teamId === 998 || prize.teamId === 999)).toBe(false);
  });
});
