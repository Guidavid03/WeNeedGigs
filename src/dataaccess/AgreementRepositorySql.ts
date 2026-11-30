// Repositório de acordos em SQL (RepositorioAcordoSQL). Iteração 3, 6.3 e Figura 22: implementa AgreementRepository.
import Database from 'better-sqlite3';
import { Agreement } from '../domain/entities/Agreement';
import { AgreementRepository } from './AgreementRepository';

export class AgreementRepositorySql implements AgreementRepository {
  constructor(private readonly db: Database.Database) {}

  /** INSERT na tabela agreement; a restrição UNIQUE garante um acordo por candidatura (6.3). */
  insert(agreement: Agreement): number {
    throw new Error('Not implemented');
  }
}