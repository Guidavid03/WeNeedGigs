// Fixed clock (RelogioFixo). Iteration 3, 6.4 and 6.6: allows controlling the current timestamp to test deadlines.
import { Clock } from '../../src/domain/services/Clock';

export class FixedClock implements Clock {
  constructor(private instant: Date) {}

  now(): Date {
    return this.instant;
  }

  set(instant: Date): void {
    this.instant = instant;
  }
}