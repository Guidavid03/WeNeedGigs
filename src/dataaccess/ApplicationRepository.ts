// Application repository (RepositorioCandidatura). Iteration 3, 4.2 and Figure 13: access interface for applications.
import { Application } from '../domain/entities/Application';

export interface ApplicationRepository {
  /** Insert (inserir): stores the application, assigns its identifier, and returns it. */
  insert(application: Application): number;
  /** Get (obter): returns the application (along with its listing) or null. */
  get(applicationId: number): Application | null;
  /** Update (atualizar): saves multiple applications together (NFR08). */
  update(applications: Application[]): boolean;
  /** Has active (existeAtiva): does the Artist have an application for the listing that is not closed? */
  hasActive(username: string, listingId: number): boolean;
  /** Get other pending (obterOutrasPendentes): PENDING applications for the same listing, excluding the given one. */
  getOtherPending(application: Application): Application[];
}