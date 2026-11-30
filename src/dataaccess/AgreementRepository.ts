// Repositório de acordos (RepositorioAcordo). Iteração 3, 4.2 e Figura 13: nestes casos o acordo só é criado, nunca alterado.
import { Agreement } from '../domain/entities/Agreement';

export interface AgreementRepository {
  /** Inserir (inserir): guarda o acordo e devolve o identificador. */
  insert(agreement: Agreement): number;
}