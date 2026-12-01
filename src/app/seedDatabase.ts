// Demo data (no equivalent in Iteration 3). Inserts demonstration accounts and listings when the database is empty.
import bcrypt from 'bcrypt';
import Database from 'better-sqlite3';

const DEMO_PASSWORD = 'password';
const DAYS_AHEAD = 30;

export function seedDatabase(db: Database.Database): void {
  const { n } = db.prepare('SELECT COUNT(*) AS n FROM user').get() as { n: number };
  if (n > 0) return;

  const hash = bcrypt.hashSync(DEMO_PASSWORD, 10);
  const addUser = db.prepare(
    'INSERT INTO user (username, name, email, password_hash, account_type) VALUES (?, ?, ?, ?, ?)',
  );
  addUser.run('venue1', 'Bar do Porto', 'venue1@example.com', hash, 'VENUE');
  addUser.run('artist1', 'The Blue Notes', 'artist1@example.com', hash, 'ARTIST');
  addUser.run('artist2', 'DJ Marés', 'artist2@example.com', hash, 'ARTIST');

  const startsAt = new Date(Date.now() + DAYS_AHEAD * 24 * 60 * 60 * 1000).toISOString();
  const addListing = db.prepare(
    `INSERT INTO listing (state, title, payment, starts_at, allows_counter_offer, venue_username)
     VALUES ('OPEN', ?, ?, ?, ?, 'venue1')`,
  );
  addListing.run('Noite de jazz', 120, startsAt, 1);
  addListing.run('Sexta de DJ set', 80, startsAt, 0);
}