// SQL agreement repository (RepositorioAcordoSQL). Iteration 3, 6.3 and Figure 22: implements AgreementRepository.
import Database from 'better-sqlite3';
import { Agreement } from '../domain/entities/Agreement';
import { AgreementRepository } from './AgreementRepository';

export class AgreementRepositorySql implements AgreementRepository {
  constructor(private readonly db: Database.Database) {}

  /** The UNIQUE constraint on application_id allows at most one agreement per application (6.3). */
  insert(agreement: Agreement): number {
    const result = this.db
      .prepare(
        'INSERT INTO agreement (application_id, created_at, state, cancellation_reason) VALUES (?, ?, ?, ?)',
      )
      .run(
        agreement.getApplication().getId(),
        agreement.getCreatedAt().toISOString(),
        agreement.getState(),
        agreement.getCancellationReason(),
      );
    return Number(result.lastInsertRowid);
  }
}