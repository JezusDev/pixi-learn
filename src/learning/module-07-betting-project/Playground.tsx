import type { PlaygroundProps } from '../types';
import { PrizeWheelFeature } from './PrizeWheelFeature';

export function BettingProjectPlayground({ mode }: PlaygroundProps) {
  return <PrizeWheelFeature startMode={mode === 'start'} />;
}
