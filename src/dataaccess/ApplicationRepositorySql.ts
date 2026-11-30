// SQL application repository (RepositorioCandidaturaSQL). Iteration 3, 6.3 and Figure 22: implements ApplicationRepository.
import Database from 'better-sqlite3';
import { Application } from '../domain/entities/Application';
import { ApplicationRepository } from './ApplicationRepository';

export class ApplicationRepositorySql implements ApplicationRepository {
  constructor(private readonly db: Database.Database) {}

  /** INSERT; assigns the generated id (lastInsertRowid) to the application and returns it. */
  insert(application: Application): number {
    throw new Error('Not implemented');
  }

  /** SELECT with a join to the listing, to reconstruct the Application with its Listing. */
  get(applicationId: number): Application | null {
    throw new Error('Not implemented');
  }

  /** UPDATE the status of each application; atomicity is provided by the service's Transaction. */
  update(applications: Application[]): boolean {
    throw new Error('Not implemented');
  }

  /** Does an application from the Artist for the listing exist with a status other than CLOSED? */
  hasActive(username: string, listingId: number): boolean {
    throw new Error('Not implemented');
  }

  /** PENDING applications for the same listing, excluding the given one. */
  getOtherPending(application: Application): Application[] {
    throw new Error('Not implemented');
  }
}