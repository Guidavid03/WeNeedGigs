// Configuração da aplicação (ConfiguracaoAplicacao). Iteração 3, 6.4: cria e liga todas as partes, sem framework de injeção.
import Database from 'better-sqlite3';
import { Express } from 'express';

export class AppConfiguration {
  constructor(private readonly db: Database.Database) {}

  /** Cria os repositórios SQL e a TransactionSqlite sobre a mesma ligação à base de dados. */
  createRepositories(): void {
    throw new Error('Not implemented');
  }

  /** Cria SystemClock, NotificationService, ApplicationService e ConsultationService com as dependências no construtor. */
  createServices(): void {
    throw new Error('Not implemented');
  }

  /** Cria ApplicationPresenter e AcceptancePresenter. */
  createPresenters(): void {
    throw new Error('Not implemented');
  }

  /**
   * Regista as rotas, cada uma com o requireAccountType adequado:
   *   GET  /listings/:id/application    -> ApplicationPresenter.start   (ARTIST)
   *   POST /listings/:id/application    -> ApplicationPresenter.confirm (ARTIST)
   *   GET  /applications/:id/acceptance -> AcceptancePresenter.start    (VENUE)
   *   POST /applications/:id/acceptance -> AcceptancePresenter.confirm  (VENUE)
   * Configura também express-session e a leitura de formulários (urlencoded).
   */
  registerRoutes(server: Express): void {
    throw new Error('Not implemented');
  }
}