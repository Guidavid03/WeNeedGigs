// Application configuration (ConfiguracaoAplicacao). Iteration 3, 6.4: creates and wires every part with constructor injection, no injection framework.
import express, { Express } from 'express';
import session from 'express-session';
import Database from 'better-sqlite3';
import { AgreementRepository } from '../dataaccess/AgreementRepository';
import { AgreementRepositorySql } from '../dataaccess/AgreementRepositorySql';
import { ApplicationRepository } from '../dataaccess/ApplicationRepository';
import { ApplicationRepositorySql } from '../dataaccess/ApplicationRepositorySql';
import { ConsultationRepository } from '../dataaccess/ConsultationRepository';
import { ConsultationRepositorySql } from '../dataaccess/ConsultationRepositorySql';
import { ListingRepository } from '../dataaccess/ListingRepository';
import { ListingRepositorySql } from '../dataaccess/ListingRepositorySql';
import { NotificationRepository } from '../dataaccess/NotificationRepository';
import { NotificationRepositorySql } from '../dataaccess/NotificationRepositorySql';
import { Transaction } from '../dataaccess/Transaction';
import { TransactionSqlite } from '../dataaccess/TransactionSqlite';
import { UserRepository } from '../dataaccess/UserRepository';
import { UserRepositorySql } from '../dataaccess/UserRepositorySql';
import { ApplicationService } from '../domain/services/ApplicationService';
import { AuthenticationService } from '../domain/services/AuthenticationService';
import { ConsultationService } from '../domain/services/ConsultationService';
import { NotificationService } from '../domain/services/NotificationService';
import { Clock } from '../domain/services/Clock';
import { SystemClock } from '../domain/services/SystemClock';
import { AcceptancePresenter } from '../presentation/AcceptancePresenter';
import { ApplicationPresenter } from '../presentation/ApplicationPresenter';
import { HomePresenter } from '../presentation/HomePresenter';
import { LoginPresenter } from '../presentation/LoginPresenter';
import { ListingPresenter } from '../presentation/ListingPresenter';
import { requireAccountType } from '../presentation/requireAccountType';
import { requireAuthenticated } from '../presentation/requireAuthenticated';

export class AppConfiguration {
  // Assigned by the create* methods, which must be called in order.
  private listingRepository!: ListingRepository;
  private applicationRepository!: ApplicationRepository;
  private agreementRepository!: AgreementRepository;
  private notificationRepository!: NotificationRepository;
  private consultationRepository!: ConsultationRepository;
  private userRepository!: UserRepository;
  private transaction!: Transaction;
  private applicationService!: ApplicationService;
  private consultationService!: ConsultationService;
  private authenticationService!: AuthenticationService;
  private clock!: Clock;
  private applicationPresenter!: ApplicationPresenter;
  private acceptancePresenter!: AcceptancePresenter;
  private homePresenter!: HomePresenter;
  private loginPresenter!: LoginPresenter;
  private listingPresenter!: ListingPresenter;

  constructor(private readonly db: Database.Database) {}

  /** Creates the SQL repositories and the transaction over the same database connection. */
  createRepositories(): void {
    this.listingRepository = new ListingRepositorySql(this.db);
    this.applicationRepository = new ApplicationRepositorySql(this.db);
    this.agreementRepository = new AgreementRepositorySql(this.db);
    this.notificationRepository = new NotificationRepositorySql(this.db);
    this.consultationRepository = new ConsultationRepositorySql(this.db);
    this.userRepository = new UserRepositorySql(this.db);
    this.transaction = new TransactionSqlite(this.db);
  }

  /** Creates the clock and the services. */
  createServices(): void {
    this.clock = new SystemClock();
    const notificationService = new NotificationService(this.notificationRepository, this.clock);
    this.applicationService = new ApplicationService(
      this.listingRepository,
      this.applicationRepository,
      this.agreementRepository,
      notificationService,
      this.clock,
      this.transaction,
    );
    this.consultationService = new ConsultationService(this.consultationRepository, this.clock);
    this.authenticationService = new AuthenticationService(this.userRepository);
  }

  createPresenters(): void {
    this.applicationPresenter = new ApplicationPresenter(this.applicationService, this.consultationService);
    this.acceptancePresenter = new AcceptancePresenter(this.applicationService, this.consultationService);
    this.homePresenter = new HomePresenter(this.consultationService);
    this.loginPresenter = new LoginPresenter(this.authenticationService);
    this.listingPresenter = new ListingPresenter(this.consultationService);
  }

  /** Registers the session, the form parsing and the routes; each use case route requires its account type (RNF02). */
  registerRoutes(server: Express): void {
    server.use(express.urlencoded({ extended: false }));
    server.use(
      session({
        secret: process.env.SESSION_SECRET ?? 'dev-only-secret',
        resave: false,
        saveUninitialized: false,
      }),
    );

    server.get('/', (req, res) => this.homePresenter.show(req, res));
    server.get('/login', (req, res) => this.loginPresenter.showForm(req, res));
    server.post('/login', (req, res) => this.loginPresenter.login(req, res));
    server.post('/logout', (req, res) => this.loginPresenter.logout(req, res));
    server.get('/listings', (req, res) => this.listingPresenter.showSearch(req, res));

    const artistOnly = requireAccountType('ARTIST');
    const venueOnly = requireAccountType('VENUE');
    const authenticated = requireAuthenticated;
    server.get('/venues/:venueSlug/listings/:id/applications', venueOnly, (req, res) => this.listingPresenter.showVenueApplications(req, res));
    server.get('/listings/:venueSlug/:listingSlug', authenticated, (req, res) => this.applicationPresenter.start(req, res));
    server.post('/listings/:venueSlug/:listingSlug', artistOnly, (req, res) => this.applicationPresenter.confirm(req, res));
    server.post('/applications/:id/acceptance', venueOnly, (req, res) => this.acceptancePresenter.confirm(req, res));
  }
}
