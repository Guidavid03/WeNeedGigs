// RepositorioCandidatura (ApplicationRepository). Iteration 3, 4.2 and Figure 13: access interface for applications.
import { Application } from '../domain/entities/Application';

export interface ApplicationRepository {
  /** Inserir (insert): stores the application, assigns its identifier, and returns it. */
  insert(application: Application): number;
  /** Obter (get): returns the application (along with its listing) or null. */
  get(applicationId: number): Application | null;
  /** Atualizar (update): saves multiple applications together (NFR08). */
  update(applications: Application[]): boolean;
  /** ExisteAtiva (hasActive): checks whether the Artist has a non-closed application for the listing. */
  hasActive(username: string, listingId: number): boolean;
  /** ObterOutrasPendentes (getOtherPending): returns other PENDING applications for the same listing. */
  getOtherPending(application: Application): Application[];
}
