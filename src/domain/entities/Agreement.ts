// Acordo (Agreement). Iteration 3, 2.1 and 4.3: agreed performance resulting from the acceptance of an application.
import { Application } from './Application';
import { AgreementState } from './AgreementState';

export class Agreement {
  private readonly state: AgreementState = AgreementState.ACTIVE;
  private readonly cancellationReason: string | null = null;

  /**
  - Acordo(candidatura) (constructor, 4.3): creates the agreement in the ACTIVE state.
  - dataHora (createdAt) comes from the Clock, so it is passed as a parameter (6.4).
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
