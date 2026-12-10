import { describe, expect, test } from "bun:test";
import { orderPlayerClubIdsByTransferHistory, recordMatchDiscipline, recordUserCupResult, recordUserResult } from "./engine";
import type { GameState, Player, Team } from "./types";

function makeTeam(id: number, playerIds: number[]): Team {
  return {
    id,
    name: `Clube ${id}`,
    country: "POR",
    division: 1,
    rating: 60,
    badge: "",
    primaryColor: "#000000",
    secondaryColor: "#ffffff",
    budget: 0,
    playerIds,
    lineup: playerIds.slice(0, 11),
  };
}

function makePlayer(id: number): Player {
  return {
    id,
    name: `Jogador ${id}`,
    position: "AV",
    rating: 60,
    nationality: "POR",
    transferValue: 100_000,
  };
}

function makeState(): GameState {
  const player = makePlayer(7);
  const home = makeTeam(1, []);
  const away = makeTeam(2, [player.id]);
  return {
    seasonYear: 2026,
    round: 1,
    userTeamId: home.id,
    offers: [],
    offersMandatory: false,
    careerOver: false,
    teams: { [home.id]: home, [away.id]: away },
    players: { [player.id]: player },
    freeAgents: [],
    leagues: {
      1: [[{ homeId: home.id, awayId: away.id, homeGoals: null, awayGoals: null }]],
    },
    cup: { rounds: [{ name: "Final", ties: [{ homeId: home.id, awayId: away.id, homeGoals: null, awayGoals: null, winnerId: null }] }], currentRound: 0, winnerId: null },
    match: null,
    scorerStats: {},
    history: [],
    suspensions: {},
    yellowCards: {},
    playerClubSeasonStats: {
      [player.id]: {
        [home.id]: {
          appearances: 4,
          goalsLeague: 2,
          goalsCup: 1,
          yellowCards: 1,
          redCards: 0,
        },
      },
    },
    nextPlayerId: 8,
  };
}

describe("ordenação cronológica do histórico por clube", () => {
  test("respeita a sequência das transferências e não a ordem numérica dos IDs", () => {
    const state = makeState();
    state.transferHistory = [
      {
        round: 2,
        seasonYear: 2027,
        playerId: 7,
        playerName: "Jogador 7",
        fromTeamId: 20,
        toTeamId: 10,
        amount: 100_000,
        counteroffered: false,
      },
    ];

    expect(orderPlayerClubIdsByTransferHistory(state, 7, 2027, [10, 20])).toEqual([20, 10]);
  });

  test("mantém a sequência de várias transferências na mesma época", () => {
    const state = makeState();
    state.transferHistory = [
      {
        round: 2,
        seasonYear: 2027,
        playerId: 7,
        playerName: "Jogador 7",
        fromTeamId: 30,
        toTeamId: 10,
        amount: 100_000,
        counteroffered: false,
      },
      {
        round: 5,
        seasonYear: 2027,
        playerId: 7,
        playerName: "Jogador 7",
        fromTeamId: 10,
        toTeamId: 20,
        amount: 120_000,
        counteroffered: true,
      },
    ];

    expect(orderPlayerClubIdsByTransferHistory(state, 7, 2027, [20, 30, 10])).toEqual([30, 10, 20]);
  });
});

describe("estatísticas por clube após transferência", () => {
  test("preserva o histórico no clube anterior e atribui o jogo e o golo ao novo clube", () => {
    const state = makeState();
    const playerId = 7;

    // O jogador já pertence ao clube 2 quando começa este jogo.
    recordUserResult(
      state,
      0,
      1,
      [playerId],
      [playerId],
      { [playerId]: 2 },
    );

    expect(state.playerClubSeasonStats?.[playerId]?.[1]).toEqual({
      appearances: 4,
      goalsLeague: 2,
      goalsCup: 1,
      yellowCards: 1,
      redCards: 0,
    });
    expect(state.playerClubSeasonStats?.[playerId]?.[2]).toEqual({
      appearances: 1,
      goalsLeague: 1,
      goalsCup: 0,
      yellowCards: 0,
      redCards: 0,
    });
    expect(state.appearanceStats?.[playerId]).toBe(1);
    expect(state.scorerStats?.[playerId]?.league).toBe(1);
  });

  test("a Taça atribui presenças e golos ao clube do snapshot", () => {
    const state = makeState();
    const playerId = 7;

    recordUserCupResult(
      state,
      0,
      1,
      undefined,
      [playerId],
      [playerId],
      { [playerId]: 2 },
    );

    expect(state.playerClubSeasonStats?.[playerId]?.[1]?.appearances).toBe(4);
    expect(state.playerClubSeasonStats?.[playerId]?.[2]).toMatchObject({
      appearances: 1,
      goalsCup: 1,
    });
  });

  test("um marcador da Taça não substitui a lista explícita de participantes", () => {
    const state = makeState();
    const playerId = 7;

    recordUserCupResult(state, 0, 1, undefined, [playerId], [], { [playerId]: 2 });

    expect(state.playerClubSeasonStats?.[playerId]?.[2]?.goalsCup).toBe(1);
    expect(state.playerClubSeasonStats?.[playerId]?.[2]?.appearances).toBe(0);
  });

  test("um cartão regista disciplina no clube do snapshot, mas nunca cria uma presença", () => {
    const state = makeState();
    const playerId = 7;

    recordMatchDiscipline(
      state,
      [{ playerId, type: "yellow" }],
      { [playerId]: 2 },
    );

    expect(state.playerClubSeasonStats?.[playerId]?.[1]?.yellowCards).toBe(1);
    expect(state.playerClubSeasonStats?.[playerId]?.[2]?.yellowCards).toBe(1);
    expect(state.playerClubSeasonStats?.[playerId]?.[2]?.appearances).toBe(0);
    expect(state.appearanceStats?.[playerId]).toBeUndefined();
  });

  test("um marcador não substitui a lista explícita de participantes", () => {
    const state = makeState();
    const playerId = 7;

    recordUserResult(state, 0, 1, [playerId], [], { [playerId]: 2 });

    expect(state.playerClubSeasonStats?.[playerId]?.[2]?.goalsLeague).toBe(1);
    expect(state.playerClubSeasonStats?.[playerId]?.[2]?.appearances).toBe(0);
  });
});
