// Repositório de acordos de teste (RepositorioAcordoTeste). Iteração 3, 6.6: guarda os acordos em memória.
import { AgreementRepository } from '../../src/dataaccess/AgreementRepository';
import { Agreement } from '../../src/domain/entities/Agreement';

export class AgreementRepositoryTest implements AgreementRepository {
  insert(agreement: Agreement): number {
    throw new Error('Not implemented');
  }

  /** Só existe no simulador: permite verificar os acordos criados. */
  agreements(): Agreement[] {
    throw new Error('Not implemented');
  }
}