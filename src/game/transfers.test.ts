import { describe, expect, test } from "bun:test";
import { expireTransferNegotiations, processAiTransfers, validateTransfer } from "./transfers";
import type { GameState, Player, Team } from "./types";

function makeTeam(id: number, playerIds: number[], budget = 20_000_000): Team {
  return {
    id,
    name: `Clube ${id}`,
    country: "POR",
    division: 1,
    rating: 65,
    badge: "",
    primaryColor: "#000000",
    secondaryColor: "#ffffff",
    budget,
    playerIds,
    lineup: playerIds.slice(0, 11),
  };
}

function makeState(round = 1): GameState {
  const players: Record<number, Player> = {};
  const sellerIds: number[] = [];
  const buyerIds: number[] = [];
  let id = 1;
  const add = (target: number[], position: Player["position"], rating: number) => {
    const playerId = id++;
    target.push(playerId);
    players[playerId] = { id: playerId, name: `Jogador ${playerId}`, position, rating, nationality: "POR", transferValue: 1_000_000 };
  };
  // Seller has surplus defenders and a valuable player to sell.
  for (let i = 0; i < 2; i++) add(sellerIds, "GR", 65);
  for (let i = 0; i < 6; i++) add(sellerIds, "DEF", i === 5 ? 90 : 65);
  for (let i = 0; i < 6; i++) add(sellerIds, "MED", 65);
  for (let i = 0; i < 6; i++) add(sellerIds, "AV", 65);
  // Buyer is short of defenders and has a weaker squad.
  add(buyerIds, "GR", 50);
  for (let i = 0; i < 4; i++) add(buyerIds, "DEF", 45);
  for (let i = 0; i < 5; i++) add(buyerIds, "MED", 45);
  for (let i = 0; i < 5; i++) add(buyerIds, "AV", 45);
  const userIds = [id++];
  players[userIds[0]] = { id: userIds[0], name: "Jogador do utilizador", position: "AV", rating: 80, nationality: "POR", transferValue: 1_000_000 };
  const seller = makeTeam(1, sellerIds);
  const buyer = makeTeam(2, buyerIds);
  const user = makeTeam(3, userIds);
  return {
    seasonYear: 2026,
    round,
    userTeamId: 3,
    offers: [],
    offersMandatory: false,
    careerOver: false,
    teams: { 1: seller, 2: buyer, 3: user },
    players,
    freeAgents: [],
    leagues: {},
    cup: { rounds: [], currentRound: 0, winnerId: null },
    match: null,
    history: [],
    scorerStats: {},
    nextPlayerId: id,
  };
}

describe("mercado de transferências da IA", () => {
  test("só funciona nas jornadas das janelas definidas", () => {
    const state = makeState(5);
    expect(processAiTransfers(state, 5, () => 0)).toEqual([]);
    expect(state.transferHistory ?? []).toHaveLength(0);
  });

  test("concretiza imediatamente uma transferência entre clubes IA e regista o histórico", () => {
    const state = makeState(2);
    const seller = state.teams[1];
    const buyer = state.teams[2];
    const playerId = seller.playerIds.find((id) => state.players[id].position === "DEF" && state.players[id].rating === 90)!;
    const result = processAiTransfers(state, 2, () => 0);
    expect(result.length).toBeGreaterThan(0);
    const transfer = result[0];
    expect(state.teams[transfer.fromTeamId].playerIds).not.toContain(transfer.playerId);
    expect(state.teams[transfer.toTeamId].playerIds).toContain(transfer.playerId);
    expect(state.transferHistory?.[0]).toMatchObject({ playerId: transfer.playerId, round: 2, seasonYear: 2026 });
    expect(state.teams[transfer.fromTeamId].budget).toBeGreaterThan(seller.budget - 1);
    expect(state.teams[transfer.toTeamId].budget).toBeLessThanOrEqual(buyer.budget);
    expect(state.teams[3].playerIds).toHaveLength(1);
    expect(state.teams[3].playerIds).not.toContain(playerId);
  });

  test("nunca deixa o vendedor abaixo dos mínimos posicionais nem excede 25 jogadores", () => {
    const state = makeState(10);
    processAiTransfers(state, 10, () => 0);
    for (const team of Object.values(state.teams).filter((club) => club.id !== state.userTeamId)) {
      expect(team.playerIds.length).toBeLessThanOrEqual(25);
      const counts = { GR: 0, DEF: 0, MED: 0, AV: 0 };
      for (const id of team.playerIds) counts[state.players[id].position]++;
      expect(counts.GR).toBeGreaterThanOrEqual(1);
      expect(counts.DEF).toBeGreaterThanOrEqual(5);
      expect(counts.MED).toBeGreaterThanOrEqual(5);
      expect(counts.AV).toBeGreaterThanOrEqual(5);
    }
  });
});


describe("validação central e validade das negociações", () => {
  test("aplica orçamento, limite de plantel e mínimos posicionais", () => {
    const state = makeState(2);
    const seller = state.teams[1];
    const buyer = state.teams[2];
    const playerId = seller.playerIds.find((id) => state.players[id].position === "DEF")!;
    expect(validateTransfer(state, playerId, buyer.id, seller.id, 1_000_000)).toBeNull();

    buyer.budget = 0;
    expect(validateTransfer(state, playerId, buyer.id, seller.id, 1_000_000)).toContain("orçamento");
    buyer.budget = 20_000_000;
    buyer.playerIds = Array.from({ length: 25 }, (_, index) => 10000 + index);
    expect(validateTransfer(state, playerId, buyer.id, seller.id, 1_000_000)).toContain("25");

    buyer.playerIds = [];
    const defenders = seller.playerIds.filter((id) => state.players[id].position === "DEF");
    seller.playerIds = seller.playerIds.filter((id) => id !== defenders[0]);
    expect(validateTransfer(state, playerId, buyer.id, seller.id, 1_000_000)).toContain("posição");
  });

  test("expira propostas e ofertas no fim de cada janela, mas não antes", () => {
    const state = makeState(4);
    state.transferProposals = [{ playerId: 1, sellerTeamId: 1, amount: 10, counterAmount: 20, createdRound: 4, seasonYear: 2026 }];
    state.bids = [{ playerId: 1, teamId: 2, amount: 20 }];
    expireTransferNegotiations(state, 3);
    expect(state.transferProposals).toHaveLength(1);
    expect(state.bids).toHaveLength(1);
    expireTransferNegotiations(state, 4);
    expect(state.transferProposals).toEqual([]);
    expect(state.bids).toEqual([]);
  });
});
