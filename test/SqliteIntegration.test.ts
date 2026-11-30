// Integration tests of the SQL data access. Iteration 3, 6.3 and 6.5: database constraints and transaction rollback (RNF08).
import Database from 'better-sqlite3';
import { beforeEach, describe, expect, it } from 'vitest';
import { AgreementRepositorySql } from '../src/dataaccess/AgreementRepositorySql';
import { ApplicationRepositorySql } from '../src/dataaccess/ApplicationRepositorySql';
import { ListingRepositorySql } from '../src/dataaccess/ListingRepositorySql';
import { NotificationRepository } from '../src/dataaccess/NotificationRepository';
import { NotificationRepositorySql } from '../src/dataaccess/NotificationRepositorySql';
import { TransactionSqlite } from '../src/dataaccess/TransactionSqlite';
import { openDatabase } from '../src/dataaccess/openDatabase';
import { Agreement } from '../src/domain/entities/Agreement';
import { Application } from '../src/domain/entities/Application';
import { ApplicationState } from '../src/domain/entities/ApplicationState';
import { ListingState } from '../src/domain/entities/ListingState';
import { ApplicationService } from '../src/domain/services/ApplicationService';
import { NotificationService } from '../src/domain/services/NotificationService';
import { FixedClock } from './simulators/FixedClock';
import { NOW, VENUE } from './simulators/Scenario';

class FailingNotificationRepository implements NotificationRepository {
  insert(): number {
    throw new Error('storage failure');
  }
}

describe('SQLite data access', () => {
  let db: Database.Database;
  let listings: ListingRepositorySql;
  let applications: ApplicationRepositorySql;
  let agreements: AgreementRepositorySql;
  let clock: FixedClock;

  const count = (table: string): number =>
    (db.prepare(`SELECT COUNT(*) AS n FROM ${table}`).get() as { n: number }).n;

  const buildService = (notifications: NotificationRepository): ApplicationService =>
    new ApplicationService(
      listings,
      applications,
      agreements,
      new NotificationService(notifications, clock),
      clock,
      new TransactionSqlite(db),
    );

  beforeEach(() => {
    db = openDatabase(':memory:');
    listings = new ListingRepositorySql(db);
    applications = new ApplicationRepositorySql(db);
    agreements = new AgreementRepositorySql(db);
    clock = new FixedClock(NOW);

    const addUser = db.prepare(
      'INSERT INTO user (username, name, email, password_hash, account_type) VALUES (?, ?, ?, ?, ?)',
    );
    addUser.run(VENUE, 'Venue One', 'venue1@example.com', 'x', 'VENUE');
    for (const artist of ['artistA', 'artistB']) {
      addUser.run(artist, `Name ${artist}`, `${artist}@example.com`, 'x', 'ARTIST');
    }
    db.prepare(
      `INSERT INTO listing (state, title, payment, starts_at, allows_counter_offer, venue_username)
       VALUES ('OPEN', 'Friday gig', 100, '2026-12-20T21:00:00.000Z', 0, ?)`,
    ).run(VENUE);
  });

  const newApplication = (artist: string): Application =>
    new Application(ApplicationState.PENDING, listings.get(1)!, artist, null);

  it('reads a listing and persists its state change', () => {
    const listing = listings.get(1)!;
    expect(listing.getState()).toBe(ListingState.OPEN);
    expect(listing.getStartsAt().toISOString()).toBe('2026-12-20T21:00:00.000Z');
    expect(listings.get(99)).toBeNull();

    listing.agree();
    expect(listings.update(listing)).toBe(true);
    expect(listings.get(1)!.getState()).toBe(ListingState.AGREED);
  });

  it('inserts an application, assigns its id and reads it back with its listing', () => {
    const application = newApplication('artistA');
    const id = applications.insert(application);

    expect(application.getId()).toBe(id);
    const stored = applications.get(id)!;
    expect(stored.getArtistUsername()).toBe('artistA');
    expect(stored.getListing().getId()).toBe(1);
    expect(applications.hasActive('artistA', 1)).toBe(true);
    expect(applications.hasActive('artistB', 1)).toBe(false);
  });

  it('rejects a second active application of the same artist to the same listing', () => {
    applications.insert(newApplication('artistA'));

    expect(() => applications.insert(newApplication('artistA'))).toThrow();
  });

  it('allows a new application once the previous one is closed', () => {
    const id = applications.insert(newApplication('artistA'));
    db.prepare("UPDATE application SET state = 'CLOSED' WHERE id = ?").run(id);

    expect(applications.hasActive('artistA', 1)).toBe(false);
    expect(() => applications.insert(newApplication('artistA'))).not.toThrow();
  });

  it('rejects a second agreement for the same application', () => {
    const application = newApplication('artistA');
    applications.insert(application);
    agreements.insert(new Agreement(application, NOW));

    expect(() => agreements.insert(new Agreement(application, NOW))).toThrow();
  });

  it('returns only the other pending applications of the listing', () => {
    const a = newApplication('artistA');
    const b = newApplication('artistB');
    applications.insert(a);
    applications.insert(b);

    expect(applications.getOtherPending(a).map((x) => x.getArtistUsername())).toEqual(['artistB']);
    b.suspend();
    applications.update([b]);
    expect(applications.getOtherPending(a)).toHaveLength(0);
  });

  it('UC09 on SQLite: registers an application and notifies the venue', () => {
    const service = buildService(new NotificationRepositorySql(db));

    expect(service.register('artistA', { listingId: 1, counterOffer: null })).toBe(true);
    expect(service.register('artistA', { listingId: 1, counterOffer: null })).toBe(false);
    expect(count('application')).toBe(1);
    expect(count('notification')).toBe(1);
  });

  it('UC11 on SQLite: accepts, creates the agreement and suspends the others', () => {
    const service = buildService(new NotificationRepositorySql(db));
    const idA = applications.insert(newApplication('artistA'));
    const idB = applications.insert(newApplication('artistB'));

    expect(service.accept(VENUE, idA)).toBe(true);

    expect(applications.get(idA)!.getState()).toBe(ApplicationState.ACCEPTED);
    expect(applications.get(idB)!.getState()).toBe(ApplicationState.SUSPENDED);
    expect(listings.get(1)!.getState()).toBe(ListingState.AGREED);
    expect(count('agreement')).toBe(1);
    expect(count('notification')).toBe(2);
  });

  it('UC11 on SQLite: rolls everything back when a step fails (RNF08)', () => {
    const service = buildService(new FailingNotificationRepository());
    const idA = applications.insert(newApplication('artistA'));
    const idB = applications.insert(newApplication('artistB'));

    expect(service.accept(VENUE, idA)).toBe(false);

    expect(applications.get(idA)!.getState()).toBe(ApplicationState.PENDING);
    expect(applications.get(idB)!.getState()).toBe(ApplicationState.PENDING);
    expect(listings.get(1)!.getState()).toBe(ListingState.OPEN);
    expect(count('agreement')).toBe(0);
  });
});