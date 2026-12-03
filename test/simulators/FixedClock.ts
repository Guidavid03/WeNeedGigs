// RelogioFixo (FixedClock). Iteration 3, 6.4 and 6.6: controls the current timestamp for deadline tests.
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
