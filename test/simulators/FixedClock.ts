// Relógio fixo (RelogioFixo). Iteração 3, 6.4 e 6.6: permite controlar o instante atual para testar prazos.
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