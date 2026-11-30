// Test agreement repository (RepositorioAcordoTeste). Iteration 3, 6.6: stores agreements in memory.
import { AgreementRepository } from '../../src/dataaccess/AgreementRepository';
import { Agreement } from '../../src/domain/entities/Agreement';

export class AgreementRepositoryTest implements AgreementRepository {
  private readonly stored: Agreement[] = [];

  insert(agreement: Agreement): number {
    this.stored.push(agreement);
    return this.stored.length;
  }

  /** Simulator only: allows checking the agreements created. */
  agreements(): Agreement[] {
    return [...this.stored];
  }
}