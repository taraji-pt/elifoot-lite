import type { Position } from "@/game/types";

/** Jogador no ficheiro de clubes: só nome, posição e nacionalidade (código 3 letras). */
export interface PlayerSeed {
  name: string;
  position: Position;
  nationality: string;
  /** Rating individual opcional (1-100); vazio = calculado automaticamente. */
  rating?: number;
}

/** Clube na base de dados. O rating individual é opcional; quando não é definido, é calculado a partir da força do clube. A divisão é atribuída pelo ranking de força dos clubes dos países escolhidos no início do jogo. */

export interface TeamSeed {
  id: number;
  name: string;
  /** código de 3 letras do país (ver data/countries.ts) */
  country: string;
  /** nome do estádio onde o clube joga em casa (opcional) */
  stadium?: string;
  /** cidade do estádio (opcional) */
  city?: string;
  /** capacidade do estádio em espectadores (opcional) */
  capacity?: number;
  /** ano de fundação do clube (opcional) */
  founded?: number;
  /** nome do ficheiro da foto em public/assets/stadiums (opcional) */
  stadiumImage?: string;
  /** força do clube 0-100 */
  rating: number;
  /** "" = emblema gerado; ou "/assets/badges/x.png" */
  badge: string;
  primaryColor: string;
  secondaryColor: string;
  /** opcional; quando definido, contém os jogadores reais do plantel inicial */
  players?: PlayerSeed[];
  /** legado/ignorado: a divisão é calculada pelo ranking de força */
  division?: number;
}
