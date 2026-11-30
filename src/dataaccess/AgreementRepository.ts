// Agreement repository (RepositorioAcordo). Iteration 3, 4.2 and Figure 13: in these use cases, the agreement is only created, never modified.
import { Agreement } from '../domain/entities/Agreement';

export interface AgreementRepository {
  /** Insert (inserir): stores the agreement and returns its identifier. */
  insert(agreement: Agreement): number;
}