export interface Player {
  id: string;
  name: string;
  buyIns: BuyIn[];
  totalInvested: number;
}

export interface BuyIn {
  id: string;
  playerId: string;
  timestamp: number;
  amount: number;
  chipValue: number;
}

export interface GameConfig {
  buyInAmount: number;
  chipsPerBuyIn: number;
  chipToMoneyRatio: number;
}

export interface GameSession {
  id: string;
  players: Player[];
  config: GameConfig;
  startTime: number;
  isActive: boolean;
}

export interface Settlement {
  playerId: string;
  playerName: string;
  buyIns: number;
  totalInvested: number;
  remainingChips: number;
  finalValue: number;
  netGainLoss: number;
}