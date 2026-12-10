export type Position = "GR" | "DEF" | "MED" | "AV";

export const POSITIONS: Position[] = ["GR", "DEF", "MED", "AV"];

export interface Player {
  id: number;
  name: string;
  position: Position;
  rating: number;
  /** código de 3 letras (ver data/countries.ts) */
  nationality: string;
  transferValue: number;
}

export interface Team {
  id: number;
  name: string;
  country: string;
  /** estádio habitual do clube; opcional */
  stadium?: string;
  /** cidade onde o clube joga em casa; opcional */
  city?: string;
  /** capacidade do estádio em espectadores; opcional */
  capacity?: number;
  /** ano de fundação do clube; opcional */
  founded?: number;
  /** nome do ficheiro da foto do estádio em public/assets/stadiums; opcional */
  stadiumImage?: string;
  /** 1..N = divisões a competir; 0 = Reserva (fora das divisões) */
  division: number;
  /** força do clube (0-100) — gera ratings e orçamento */
  rating: number;
  /** caminho para imagem, ex: "/assets/badges/benfica.png". Vazio = badge gerado. */
  badge: string;
  primaryColor: string;
  secondaryColor: string;
  budget: number;
  playerIds: number[];
  /** 11 titulares (ids). */
  lineup: number[];
  /** distribuição DEF/MED/AV escolhida para o onze; GR é sempre 1 */
  lineupFormation?: { DEF: number; MED: number; AV: number };
}

export interface Fixture {
  homeId: number;
  awayId: number;
  homeGoals: number | null;
  awayGoals: number | null;
  scorerIds?: number[];
  redCardIds?: number[];
  appearanceIds?: number[];
}

export interface CupTie {
  homeId: number;
  awayId: number;
  homeGoals: number | null;
  awayGoals: number | null;
  /** true se decidido nos penáltis */
  penalties?: boolean;
  scorerIds?: number[];
  redCardIds?: number[];
  yellowCardIds?: number[];
  secondYellowCardIds?: number[];
  appearanceIds?: number[];
  winnerId: number | null;
}

export interface CupRound {
  name: string;
  ties: CupTie[];
}

export interface Cup {
  rounds: CupRound[];
  currentRound: number;
  winnerId: number | null;
}

export type MatchCompetition = "league" | "cup";

export interface MatchState {
  competition: MatchCompetition;
  homeId: number;
  awayId: number;
  homeGoals: number;
  awayGoals: number;
  half: 1 | 2;
  /** lineup do utilizador durante o jogo */
  userLineup: number[];
  subsUsed: number;
  events: string[];
  scorerIds: number[];
  appearedPlayerIds?: number[];
  /** clube de cada jogador no momento em que o jogo começou; preserva a atribuição após transferências */
  playerTeamIds?: Record<number, number>;
  /** onze inicial do utilizador, para comparar a alteração táctica */
  startingUserLineup?: number[];
  /** jogadores suspensos antes do apito inicial, indisponíveis também no banco */
  unavailablePlayerIds?: number[];
  /** -100 = muito defensiva; +100 = muito ofensiva */
  tacticalIntent?: number;
  /** jogadores expulsos neste jogo */
  redCardIds?: number[];
  /** jogadores que viram amarelo neste jogo */
  yellowCardIds?: number[];
  secondYellowCardIds?: number[];
  /** acontecimentos do jogo, com minuto e marcador */
  finished: boolean;
  /** simulação imediata: apresentar diretamente o apito final */
  instantSimulation?: boolean;
  cupPenaltyWinnerId?: number;
}

export interface GoalStats {
  league: number;
  cup: number;
}

export interface PlayerClubSeasonStats {
  appearances: number;
  goalsLeague: number;
  goalsCup: number;
  yellowCards: number;
  redCards: number;
}

export interface PlayerSeasonRecord {
  season: string;
  teamId: number | null;
  teamName: string;
  appearances: number;
  goalsLeague: number;
  goalsCup: number;
  yellowCards: number;
  redCards: number;
  rating: number;
}

export interface PlayerDevelopment {
  playerId: number;
  previousRating: number;
  newRating: number;
  change: number;
  appearances: number;
  matchesPlayed: number;
  goals: number;
}

export interface SeasonPrize {
  teamId: number;
  amount: number;
  awards: string[];
}

export interface SeasonReview {
  season: string;
  userDivision: number;
  userPosition: number;
  userPoints: number;
  cupWinnerId: number | null;
  promoted: number[];
  relegatedDown: number[];
  droppedOut: number[];
  climbers: number[];
  outcome: "promoted" | "stayed" | "relegated" | "out";
  scorers: Record<number, GoalStats>;
  playerDevelopment: PlayerDevelopment[];
  /** Prémios pagos aos clubes no fecho desta época. */
  prizes?: SeasonPrize[];
}

export interface Celebration {
  type: "league" | "cup" | "double" | "promotion";
  season: string;
  teamId: number;
}

export interface SeasonSummary {
  season: string;
  clubId?: number;
  club: string;
  division: number;
  position: number;
  points: number;
  note: string;
  /** conquistas registadas no fim desta época */
  leagueChampion?: boolean;
  cupWinner?: boolean;
  promoted?: boolean;
  /** Desempenho do clube na Taça nesta época. */
  cupPerformance?: string;
}

export interface Bid {
  playerId: number;
  teamId: number;
  amount: number;
}

export interface UserTransferProposal {
  playerId: number;
  sellerTeamId: number;
  amount: number;
  counterAmount?: number;
  createdRound: number;
  seasonYear: number;
}

export interface AiTransferRecord {
  round: number;
  seasonYear: number;
  playerId: number;
  playerName: string;
  fromTeamId: number;
  toTeamId: number | null;
  amount: number;
  counteroffered: boolean;
}

export interface GameState {
  /** propostas de outros clubes pelos jogadores do utilizador */
  bids?: Bid[];
  /** jogadores do utilizador colocados ativamente no mercado */
  listedForTransfer?: number[];
  /** histórico de transferências entre clubes controlados pela IA */
  transferHistory?: AiTransferRecord[];
  transferProposals?: UserTransferProposal[];
  seasonYear: number;
  round: number;
  userTeamId: number;
  /** propostas de outros clubes para treinar (fim de época) */
  offers: number[];
  /** true quando o clube do utilizador caiu fora das divisões: tem de aceitar */
  offersMandatory: boolean;
  /** sem clube e sem propostas = fim de carreira */
  careerOver: boolean;
  teams: Record<number, Team>;
  players: Record<number, Player>;
  /** jogadores sem equipa (mercado livre) */
  freeAgents: number[];
  /** fixtures por divisão: leagues[division][round] */
  leagues: Record<number, Fixture[][]>;
  cup: Cup;
  match: MatchState | null;
  celebration?: Celebration | null;
  seasonReview?: SeasonReview | null;
  history: SeasonSummary[];
  /** golos acumulados na época em curso */
  scorerStats: Record<number, GoalStats>;
  /** histórico de épocas, clubes e estatísticas por jogador */
  playerSeasonHistory?: Record<number, PlayerSeasonRecord[]>;
  /** estatísticas da época corrente discriminadas por clube */
  playerClubSeasonStats?: Record<number, Record<number, PlayerClubSeasonStats>>;
  /** presenças acumuladas na época em curso */
  appearanceStats?: Record<number, number>;
  /** número de jogos que cada jogador ainda tem de cumprir por suspensão */
  suspensions?: Record<number, number>;
  /** amarelos acumulados na época por jogador (reset a zero ao atingir 5) */
  yellowCards?: Record<number, number>;
  nextPlayerId: number;
  /** imagem opcional personalizada da carreira, comprimida */ 
  careerImage?: string | null;
}
