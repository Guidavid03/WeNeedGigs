// RelogioSistema (SystemClock). Iteration 3, 6.4: runtime implementation; tests use a fixed clock.
import { Clock } from './Clock';

export class SystemClock implements Clock {
  now(): Date {
    return new Date();
  }
}
