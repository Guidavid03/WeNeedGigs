// Repositório de candidaturas em SQL (RepositorioCandidaturaSQL). Iteração 3, 6.3 e Figura 22: implementa ApplicationRepository.
import Database from 'better-sqlite3';
import { Application } from '../domain/entities/Application';
import { ApplicationRepository } from './ApplicationRepository';

export class ApplicationRepositorySql implements ApplicationRepository {
  constructor(private readonly db: Database.Database) {}

  /** INSERT; atribui à candidatura o id gerado (lastInsertRowid) e devolve-o. */
  insert(application: Application): number {
    throw new Error('Not implemented');
  }

  /** SELECT com junção ao anúncio, para reconstruir a Application com o seu Listing. */
  get(applicationId: number): Application | null {
    throw new Error('Not implemented');
  }

  /** UPDATE do estado de cada candidatura; a atomicidade é dada pela Transaction do serviço. */
  update(applications: Application[]): boolean {
    throw new Error('Not implemented');
  }

  /** Existe candidatura do Artista ao anúncio com estado diferente de CLOSED? */
  hasActive(username: string, listingId: number): boolean {
    throw new Error('Not implemented');
  }

  /** Candidaturas PENDING do mesmo anúncio, excluindo a recebida. */
  getOtherPending(application: Application): Application[] {
    throw new Error('Not implemented');
  }
}