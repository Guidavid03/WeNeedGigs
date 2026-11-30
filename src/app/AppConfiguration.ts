// Application configuration (ConfiguracaoAplicacao / AppConfiguration). Iteration 3, 6.4: creates and wires all parts together, without an injection framework.
import Database from 'better-sqlite3';
import { Express } from 'express';

export class AppConfiguration {
  constructor(private readonly db: Database.Database) {}

  /** Creates the SQL repositories and TransactionSqlite over the same database connection. */
  createRepositories(): void {
    throw new Error('Not implemented');
  }

  /** Creates SystemClock, NotificationService, ApplicationService, and ConsultationService with constructor dependencies. */
  createServices(): void {
    throw new Error('Not implemented');
  }

  /** Creates ApplicationPresenter and AcceptancePresenter. */
  createPresenters(): void {
    throw new Error('Not implemented');
  }

    /**
    - Registers the routes, each with the appropriate requireAccountType:
    -   GET  /listings/:id/application    -> ApplicationPresenter.start   (ARTIST)
    -   POST /listings/:id/application    -> ApplicationPresenter.confirm (ARTIST)
    -   GET  /applications/:id/acceptance -> AcceptancePresenter.start    (VENUE)
    -   POST /applications/:id/acceptance -> AcceptancePresenter.confirm  (VENUE)
    - Also configures express-session and form body parsing (urlencoded).
    */
  registerRoutes(server: Express): void {
    throw new Error('Not implemented');
  }
}