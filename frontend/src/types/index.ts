export type GrandPrixStatus = "UPCOMING" | "OPEN" | "CLOSED" | "COMPLETED" | "POSTPONED";

export interface Driver {
  id: string;
  name: string;
  code: string; // VER, HAM, LEC ...
  team: string;
  number: number;
  teamColor: string;
}

export interface GrandPrix {
  id: string;
  season: number;
  round: number;
  name: string;
  circuit: string;
  country: string;
  countryFlag: string;
  raceStartAt: string;
  predictCloseAt: string;
  status: GrandPrixStatus;
}

export interface League {
  id: string;
  name: string;
  ownerId: string;
  inviteCode: string;
  isPublic: boolean;
  season: number;
  memberCount: number;
  myRank?: number;
  myPoints?: number;
  createdAt: string;
}

export interface LeagueMember {
  userId: string;
  nickname: string;
  avatarUrl?: string;
  totalPoints: number;
  rank: number;
  dnsCount: number;
}

export interface PredictionRank {
  position: number;
  driverId: string;
}

export interface Prediction {
  id: string;
  userId: string;
  grandPrixId: string;
  rankPrediction: PredictionRank[];
  fastestLapDriverId: string;
  submittedAt: string;
}

export interface ScoreBreakdown {
  rankPoints: number;
  fastestLapPoints: number;
  top5Bonus: number;
  perfectBonus: number;
  total: number;
}

export interface Score {
  userId: string;
  grandPrixId: string;
  points: number;
  status: "DNS" | "DNF" | "SCORED";
  breakdown?: ScoreBreakdown;
}

export interface User {
  id: string;
  nickname: string;
  email: string;
  avatarUrl?: string;
  favoriteDriver?: string;
  favoriteTeam?: string;
  createdAt: string;
}
