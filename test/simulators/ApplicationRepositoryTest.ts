// Test application repository (RepositorioCandidaturaTeste). Iteration 3, 6.6: stores applications in memory.
import { ApplicationRepository } from '../../src/dataaccess/ApplicationRepository';
import { Application } from '../../src/domain/entities/Application';
import { ApplicationState } from '../../src/domain/entities/ApplicationState';

export class ApplicationRepositoryTest implements ApplicationRepository {
  private readonly applications = new Map<number, Application>();
  private nextId = 1;

  insert(application: Application): number {
    const id = this.nextId++;
    application.assignId(id);
    this.applications.set(id, application);
    return id;
  }

  get(applicationId: number): Application | null {
    return this.applications.get(applicationId) ?? null;
  }

  update(applications: Application[]): boolean {
    applications.forEach((application) => this.applications.set(application.getId(), application));
    return true;
  }

  hasActive(username: string, listingId: number): boolean {
    return this.all().some(
      (a) =>
        a.getArtistUsername() === username &&
        a.getListing().getId() === listingId &&
        a.getState() !== ApplicationState.CLOSED,
    );
  }

  getOtherPending(application: Application): Application[] {
    return this.all().filter(
      (a) =>
        a.getListing().getId() === application.getListing().getId() &&
        a.getId() !== application.getId() &&
        a.getState() === ApplicationState.PENDING,
    );
  }

  /** Simulator only: allows checking the final state of the applications. */
  all(): Application[] {
    return [...this.applications.values()];
  }
}