import bcrypt from 'bcrypt';
import Database from 'better-sqlite3';
import { ApplicationState } from '../domain/entities/ApplicationState';
import { ListingState } from '../domain/entities/ListingState';

export const DEMO_PASSWORD = 'password';
const DAY_MS = 24 * 60 * 60 * 1000;

/** Adds demonstration data on first startup without changing an existing database. */
export function seedDatabase(db: Database.Database, now = new Date()): void {
  const { n } = db.prepare('SELECT COUNT(*) AS n FROM user').get() as { n: number };
  if (n > 0) return;

  db.transaction(() => insertDemoData(db, now))();
}

/** Clears every domain table and recreates the demonstration data. */
export function resetDatabase(db: Database.Database, now = new Date()): void {
  db.transaction(() => {
    db.exec(`
      DELETE FROM notification;
      DELETE FROM agreement;
      DELETE FROM application;
      DELETE FROM listing;
      DELETE FROM user;
      DELETE FROM sqlite_sequence;
    `);
    insertDemoData(db, now);
  })();
}

function insertDemoData(db: Database.Database, now: Date): void {
  const passwordHash = bcrypt.hashSync(DEMO_PASSWORD, 10);
  const insertUser = db.prepare(
    'INSERT INTO user (username, name, email, password_hash, account_type) VALUES (?, ?, ?, ?, ?)',
  );

  const users = [
    ['venue1', 'Bar do Porto', 'venue1@example.com', 'VENUE'],
    ['venue2', 'Café Central', 'venue2@example.com', 'VENUE'],
    ['artist1', 'The Blue Notes', 'artist1@example.com', 'ARTIST'],
    ['artist2', 'DJ Marés', 'artist2@example.com', 'ARTIST'],
    ['artist3', 'Maria Silva', 'artist3@example.com', 'ARTIST'],
    ['artist4', 'Trio Atlântico', 'artist4@example.com', 'ARTIST'],
  ] as const;
  for (const [username, name, email, accountType] of users) {
    insertUser.run(username, name, email, passwordHash, accountType);
  }

  const startsAt = (daysFromNow: number): string =>
    new Date(now.getTime() + daysFromNow * DAY_MS).toISOString();
  const insertListing = db.prepare(
    'INSERT INTO listing (state, title, payment, starts_at, allows_counter_offer, venue_username) VALUES (?, ?, ?, ?, ?, ?)',
  );
  const addListing = (
    state: ListingState,
    title: string,
    payment: number,
    daysFromNow: number,
    allowsCounterOffer: boolean,
    venue: string,
  ): number => Number(insertListing.run(
    state,
    title,
    payment,
    startsAt(daysFromNow),
    allowsCounterOffer ? 1 : 0,
    venue,
  ).lastInsertRowid);

  const jazz = addListing(ListingState.OPEN, 'Noite de jazz', 120, 30, true, 'venue1');
  const djSet = addListing(ListingState.OPEN, 'Sexta de DJ set', 80, 18, false, 'venue1');
  const acoustic = addListing(ListingState.AGREED, 'Concerto acústico', 150, 40, true, 'venue2');
  const rock = addListing(ListingState.OPEN, 'Rock ao vivo', 200, 45, true, 'venue2');
  addListing(ListingState.OPEN, 'Música no final da tarde', 100, 5, false, 'venue1');
  addListing(ListingState.CLOSED, 'Festival de verão', 250, 60, false, 'venue2');

  const insertApplication = db.prepare(
    'INSERT INTO application (state, listing_id, artist_username, counter_offer) VALUES (?, ?, ?, ?)',
  );
  const addApplication = (
    state: ApplicationState,
    listingId: number,
    artist: string,
    counterOffer: number | null = null,
  ): number => Number(insertApplication.run(state, listingId, artist, counterOffer).lastInsertRowid);

  addApplication(ApplicationState.PENDING, jazz, 'artist1', 140);
  addApplication(ApplicationState.PENDING, jazz, 'artist2');
  addApplication(ApplicationState.PENDING, djSet, 'artist1');
  const acceptedApplication = addApplication(ApplicationState.ACCEPTED, acoustic, 'artist1');
  addApplication(ApplicationState.SUSPENDED, acoustic, 'artist2');
  addApplication(ApplicationState.PENDING, rock, 'artist3', 220);
  addApplication(ApplicationState.PENDING, rock, 'artist4');

  db.prepare(
    "INSERT INTO agreement (application_id, created_at, state, cancellation_reason) VALUES (?, ?, 'ACTIVE', NULL)",
  ).run(acceptedApplication, now.toISOString());

  const insertNotification = db.prepare(
    'INSERT INTO notification (type, recipient, message, created_at, listing_id) VALUES (?, ?, ?, ?, ?)',
  );
  insertNotification.run('APPLICATION_ACCEPTED', 'artist1', 'A candidatura a Concerto acústico foi aceite.', now.toISOString(), acoustic);
  insertNotification.run('APPLICATIONS_SUSPENDED', 'artist2', 'As candidaturas a Concerto acústico foram suspensas.', now.toISOString(), acoustic);
}
