// System clock (RelogioSistema). Iteration 3, 6.4: implementation used at runtime; tests use a fixed clock.
import { Clock } from './Clock';

export class SystemClock implements Clock {
  now(): Date {
    return new Date();
  }
}