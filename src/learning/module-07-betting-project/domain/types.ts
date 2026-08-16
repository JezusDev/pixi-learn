export const PRIZES = [
  { id: '0', value: 10, label: '10' },
  { id: '1', value: 25, label: '25' },
  { id: '2', value: 50, label: '50' },
  { id: '3', value: 100, label: '100' },
  { id: '4', value: 5, label: '5' },
  { id: '5', value: 75, label: '75' },
  { id: '6', value: 20, label: '20' },
  { id: '7', value: 200, label: '200' },
] as const;

export type Prize = (typeof PRIZES)[number];
export type PrizeId = Prize['id'];

export type SpinResult = {
  prizeId: PrizeId;
  value: number;
};

export type GameStatus =
  | 'LOADING'
  | 'READY'
  | 'REQUESTING_RESULT'
  | 'SPINNING'
  | 'SHOWING_RESULT'
  | 'ERROR';

export type GameSnapshot = {
  status: GameStatus;
  result: SpinResult | null;
  error: string | null;
};
