// SQL agreement repository (RepositorioAcordoSQL). Iteration 3, 6.3 and Figure 22: implements AgreementRepository.
import Database from 'better-sqlite3';
import { Agreement } from '../domain/entities/Agreement';
import { AgreementRepository } from './AgreementRepository';

export class AgreementRepositorySql implements AgreementRepository {
  constructor(private readonly db: Database.Database) {}

  /** INSERT into the agreement table; the UNIQUE constraint ensures one agreement per application (6.3). */
  insert(agreement: Agreement): number {
    throw new Error('Not implemented');
  }
}