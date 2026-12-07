import { GAME_CONFIG } from "@/data/gameConfig";
import { bestLineup } from "./ratings";
import type { GameState, Player, Position, Team } from "./types";

export const TRANSFER_WINDOWS = [1, 2, 3, 4, 10, 11] as const;
const MINIMUM_SQUAD: Record<Position, number> = { GR: 1, DEF: 5, MED: 5, AV: 5 };
const TARGET_SQUAD: Record<Position, number> = { GR: 2, DEF: 6, MED: 6, AV: 6 };
const MAX_SQUAD_SIZE = 25;
const MAX_DEALS_PER_ROUND = 3;

export interface AiTransferRecord {
  round: number;
  seasonYear: number;
  playerId: number;
  playerName: string;
  fromTeamId: number;
  toTeamId: number;
  amount: number;
  counteroffered: boolean;
}

function positionCounts(team: Team, players: Record<number, Player>): Record<Position, number> {
  const counts: Record<Position, number> = { GR: 0, DEF: 0, MED: 0, AV: 0 };
  for (const id of team.playerIds) {
    const position = players[id]?.position;
    if (position) counts[position] += 1;
  }
  return counts;
}



/** Remove negociações pendentes quando termina uma janela de transferências. */
export function expireTransferNegotiations(state: GameState, completedRound: number): void {
  if (completedRound === 4 || completedRound === 11) {
    state.transferProposals = [];
    state.bids = [];
  }
}

/** Validação única das regras estruturais e financeiras de qualquer transferência. */
export function validateTransfer(
  state: GameState,
  playerId: number,
  buyerTeamId: number | null,
  sellerTeamId: number | null,
  amount: number,
): string | null {
  if (!(TRANSFER_WINDOWS as readonly number[]).includes(state.round)) return "O mercado está fechado.";
  const player = state.players[playerId];
  if (!player) return "Jogador não encontrado.";
  if (!Number.isFinite(amount) || amount <= 0) return "Indica um valor válido para a transferência.";

  const buyer = buyerTeamId === null ? null : state.teams[buyerTeamId];
  const seller = sellerTeamId === null ? null : state.teams[sellerTeamId];
  if (buyerTeamId !== null && !buyer) return "Clube comprador não encontrado.";
  if (sellerTeamId !== null && !seller) return "Clube vendedor não encontrado.";
  if (buyer && seller && buyer.id === seller.id) return "O jogador já pertence a esse clube.";
  if (buyer?.playerIds.includes(playerId)) return "O jogador já pertence ao clube comprador.";
  if (seller && !seller.playerIds.includes(playerId)) return "O jogador já não pertence ao clube vendedor.";
  if (!seller && !state.freeAgents.includes(playerId)) return "O jogador não está disponível no mercado livre.";
  if (!buyer && !seller) return "A transferência não tem clubes associados.";

  if (buyer) {
    if (buyer.playerIds.length >= MAX_SQUAD_SIZE) return "O plantel comprador já atingiu o limite de 25 jogadores.";
    if (buyer.budget < amount) return "O orçamento do clube comprador é insuficiente.";
  }
  if (seller) {
    const counts = positionCounts(seller, state.players);
    if (counts[player.position] - 1 < MINIMUM_SQUAD[player.position]) {
      return `${seller.name} não pode vender mais jogadores desta posição.`;
    }
  }
  return null;
}

function averageRating(team: Team, players: Record<number, Player>): number {
  const ratings = team.playerIds.map((id) => players[id]?.rating).filter((rating): rating is number => rating !== undefined);
  return ratings.length ? ratings.reduce((sum, rating) => sum + rating, 0) / ratings.length : team.rating;
}

function canSell(team: Team, player: Player, players: Record<number, Player>): boolean {
  const counts = positionCounts(team, players);
  return team.playerIds.length > 11 && counts[player.position] - 1 >= MINIMUM_SQUAD[player.position];
}

function buyerNeed(buyer: Team, player: Player, players: Record<number, Player>): number {
  const counts = positionCounts(buyer, players);
  const positionalGap = Math.max(0, TARGET_SQUAD[player.position] - counts[player.position]);
  const qualityGap = (player.rating - averageRating(buyer, players)) / 20;
  return positionalGap * 0.12 + Math.max(-0.1, Math.min(0.2, qualityGap));
}

function chooseCandidate(state: GameState, buyer: Team, sellers: Team[], usedTeams: Set<number>, random: () => number) {
  const candidates: { seller: Team; player: Player; need: number }[] = [];
  for (const seller of sellers) {
    if (seller.id === buyer.id || usedTeams.has(seller.id)) continue;
    for (const playerId of seller.playerIds) {
      const player = state.players[playerId];
      if (!player || !canSell(seller, player, state.players)) continue;
      const need = buyerNeed(buyer, player, state.players);
      if (need <= 0.02) continue;
      candidates.push({ seller, player, need });
    }
  }
  if (!candidates.length) return null;
  candidates.sort((a, b) => b.need - a.need || b.player.rating - a.player.rating);
  const top = candidates.slice(0, Math.min(4, candidates.length));
  return top[Math.floor(random() * top.length)] ?? top[0];
}

function transferPlayer(state: GameState, seller: Team, buyer: Team, player: Player, amount: number, round: number, counteroffered: boolean): boolean {
  if (validateTransfer(state, player.id, buyer.id, seller.id, amount)) return false;
  seller.playerIds = seller.playerIds.filter((id) => id !== player.id);
  buyer.playerIds = [...buyer.playerIds, player.id];
  seller.lineup = bestLineup(seller.playerIds, state.players);
  buyer.lineup = bestLineup(buyer.playerIds, state.players);
  seller.budget += amount;
  buyer.budget -= amount;
  state.transferHistory ??= [];
  state.transferHistory.push({
    round,
    seasonYear: state.seasonYear,
    playerId: player.id,
    playerName: player.name,
    fromTeamId: seller.id,
    toTeamId: buyer.id,
    amount,
    counteroffered,
  });
  return true;
}

/** Executa um ciclo de mercado entre clubes controlados pela IA numa jornada de janela. */
export function processAiTransfers(state: GameState, round = state.round, random: () => number = Math.random): AiTransferRecord[] {
  if (!(TRANSFER_WINDOWS as readonly number[]).includes(round)) return [];
  const clubs = Object.values(state.teams).filter((team) => team.id !== state.userTeamId && team.division > 0);
  const usedTeams = new Set<number>();
  const completed: AiTransferRecord[] = [];
  const buyers = [...clubs].sort(() => random() - 0.5);
  const sellers = [...clubs];

  for (const buyer of buyers) {
    if (completed.length >= MAX_DEALS_PER_ROUND) break;
    if (usedTeams.has(buyer.id) || buyer.playerIds.length >= MAX_SQUAD_SIZE) continue;
    const candidate = chooseCandidate(state, buyer, sellers, usedTeams, random);
    if (!candidate) continue;

    const { seller, player, need } = candidate;
    const baseValue = Math.max(1, player.transferValue || 1);
    const buyerMax = Math.round((baseValue * (1.02 + Math.min(0.18, need * 0.35))) / 1000) * 1000;
    if (buyer.budget < baseValue * 0.85) continue;

    const sellerCounts = positionCounts(seller, state.players);
    const surplus = sellerCounts[player.position] > TARGET_SQUAD[player.position];
    const sellerMinimum = Math.round((baseValue * (surplus ? 0.88 : 1.02)) / 1000) * 1000;
    const openingOffer = Math.min(buyerMax, Math.round((baseValue * (0.9 + random() * 0.08)) / 1000) * 1000);
    let agreedAmount = openingOffer >= sellerMinimum ? openingOffer : 0;
    let counteroffered = false;

    // Uma única contraproposta: o vendedor pede um valor intermédio e o comprador aceita se couber na sua avaliação.
    if (!agreedAmount) {
      counteroffered = true;
      const counter = Math.min(buyerMax, Math.round((Math.max(openingOffer, sellerMinimum) * 1.04) / 1000) * 1000);
      if (counter >= sellerMinimum && counter <= buyerMax) agreedAmount = counter;
    }
    if (!agreedAmount || validateTransfer(state, player.id, buyer.id, seller.id, agreedAmount)) continue;

    if (!transferPlayer(state, seller, buyer, player, agreedAmount, round, counteroffered)) continue;
    completed.push({
      round,
      seasonYear: state.seasonYear,
      playerId: player.id,
      playerName: player.name,
      fromTeamId: seller.id,
      toTeamId: buyer.id,
      amount: agreedAmount,
      counteroffered,
    });
    usedTeams.add(buyer.id);
    usedTeams.add(seller.id);
  }

  return completed;
}
