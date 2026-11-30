// Repositório de candidaturas (RepositorioCandidatura). Iteração 3, 4.2 e Figura 13: interface de acesso às candidaturas.
import { Application } from '../domain/entities/Application';

export interface ApplicationRepository {
  /** Inserir (inserir): guarda a candidatura, atribui-lhe o identificador e devolve-o. */
  insert(application: Application): number;
  /** Obter (obter): devolve a candidatura (com o seu anúncio) ou null. */
  get(applicationId: number): Application | null;
  /** Atualizar (atualizar): guarda várias candidaturas em conjunto (RNF08). */
  update(applications: Application[]): boolean;
  /** Existe ativa (existeAtiva): o Artista tem uma candidatura ao anúncio que não esteja encerrada? */
  hasActive(username: string, listingId: number): boolean;
  /** Obter outras pendentes (obterOutrasPendentes): candidaturas PENDING do mesmo anúncio, exceto a recebida. */
  getOtherPending(application: Application): Application[];
}