// Relógio do sistema (RelogioSistema). Iteração 3, 6.4: implementação usada em execução; nos testes usa-se um relógio fixo.
import { Clock } from './Clock';

export class SystemClock implements Clock {
  now(): Date {
    return new Date();
  }
}