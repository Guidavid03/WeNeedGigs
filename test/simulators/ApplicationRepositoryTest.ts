// Repositório de candidaturas de teste (RepositorioCandidaturaTeste). Iteração 3, 6.6: guarda as candidaturas em memória.
import { ApplicationRepository } from '../../src/dataaccess/ApplicationRepository';
import { Application } from '../../src/domain/entities/Application';

export class ApplicationRepositoryTest implements ApplicationRepository {
  insert(application: Application): number {
    throw new Error('Not implemented'); // gera ids sequenciais e chama application.assignId
  }

  get(applicationId: number): Application | null {
    throw new Error('Not implemented');
  }

  update(applications: Application[]): boolean {
    throw new Error('Not implemented');
  }

  hasActive(username: string, listingId: number): boolean {
    throw new Error('Not implemented');
  }

  getOtherPending(application: Application): Application[] {
    throw new Error('Not implemented');
  }

  /** Só existe no simulador: permite verificar o estado final das candidaturas. */
  all(): Application[] {
    throw new Error('Not implemented');
  }
}