// Acordo (Acordo). Iteração 3, 2.1 e 4.3: atuação acordada, resultante da aceitação de uma candidatura.
import { Application } from './Application';
import { AgreementState } from './AgreementState';

export class Agreement {
  private readonly state: AgreementState = AgreementState.ACTIVE;
  private readonly cancellationReason: string | null = null;

  /**
   * Construtor (Acordo(candidatura), 4.3): cria o acordo no estado ACTIVE.
   * createdAt (dataHora) vem do Clock, por isso é recebido por parâmetro (6.4).
   */
  constructor(
    private readonly application: Application,
    private readonly createdAt: Date,
  ) {}

  getApplication(): Application {
    return this.application;
  }

  getCreatedAt(): Date {
    return this.createdAt;
  }

  getState(): AgreementState {
    return this.state;
  }

  getCancellationReason(): string | null {
    return this.cancellationReason;
  }
}