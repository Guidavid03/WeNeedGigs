// RepositorioAcordo (AgreementRepository). Iteration 3, 4.2 and Figure 13: these use cases create agreements but do not modify them.
import { Agreement } from '../domain/entities/Agreement';

export interface AgreementRepository {
  /** Inserir (insert): stores the agreement and returns its identifier. */
  insert(agreement: Agreement): number;
}
