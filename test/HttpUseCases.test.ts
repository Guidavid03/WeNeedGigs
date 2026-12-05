// TesteHTTP (HTTP use-case tests). Iteration 3, 6.2 and 6.5: exercises UC09 and UC11 through routes, presenters, services, and SQLite.
import bcrypt from 'bcrypt';
import express from 'express';
import { Server } from 'http';
import path from 'path';
import Database from 'better-sqlite3';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { AppConfiguration } from '../src/app/AppConfiguration';
import { openDatabase } from '../src/dataaccess/openDatabase';

const PASSWORD = 'http-test-password';
const LISTING_SLUG = 'noitedejazz';
const VENUE_SLUG = 'bardoporto';

class HttpTestClient {
  private readonly cookies = new Map<string, string>();

  constructor(private readonly baseUrl: string) {}

  async get(pathname: string): Promise<Response> {
    return this.request(pathname, 'GET');
  }

  async post(pathname: string, values: Record<string, string>): Promise<Response> {
    return this.request(pathname, 'POST', new URLSearchParams(values));
  }

  private async request(pathname: string, method: string, body?: URLSearchParams): Promise<Response> {
    const cookieHeader = [...this.cookies.entries()].map(([name, value]) => `${name}=${value}`).join('; ');
    const response = await fetch(`${this.baseUrl}${pathname}`, {
      method,
      redirect: 'manual',
      headers: {
        ...(cookieHeader ? { Cookie: cookieHeader } : {}),
        ...(body ? { 'Content-Type': 'application/x-www-form-urlencoded' } : {}),
      },
      body,
    });

    for (const cookie of response.headers.getSetCookie()) {
      const [pair] = cookie.split(';', 1);
      const separator = pair.indexOf('=');
      if (separator > 0) this.cookies.set(pair.slice(0, separator), pair.slice(separator + 1));
    }
    return response;
  }
}

describe('HTTP use cases UC09 and UC11', () => {
  let db: Database.Database;
  let server: Server;
  let client: HttpTestClient;
  let listingId: number;
  let expiredListingId: number;

  beforeEach(async () => {
    db = openDatabase(':memory:');
    insertUser('venue1', 'Bar do Porto', 'VENUE');
    insertUser('venue2', 'Outro Espaço', 'VENUE');
    insertUser('artist1', 'Artista Um', 'ARTIST');
    insertUser('artist2', 'Artista Dois', 'ARTIST');

    listingId = insertListing('Noite de jazz', 30);
    expiredListingId = insertListing('Prazo ultrapassado', 3);

    const app = express();
    app.set('view engine', 'ejs');
    app.set('views', path.resolve(__dirname, '../src/presentation/views'));
    const configuration = new AppConfiguration(db);
    configuration.createRepositories();
    configuration.createServices();
    configuration.createPresenters();
    configuration.registerRoutes(app);

    server = await new Promise<Server>((resolve) => {
      const listeningServer = app.listen(0, '127.0.0.1', () => resolve(listeningServer));
    });
    const address = server.address();
    if (address === null || typeof address === 'string') throw new Error('Test HTTP server did not bind to a TCP port');
    client = new HttpTestClient(`http://127.0.0.1:${address.port}`);
  });

  afterEach(async () => {
    await new Promise<void>((resolve, reject) => server.close((error) => error ? reject(error) : resolve()));
    db.close();
  });

  it('UC09: artist submits an application through the form and sees it persisted', async () => {
    await loginAs('artist1');
    const formPage = await client.get(`/listings/${VENUE_SLUG}/${LISTING_SLUG}`);
    expect(formPage.status).toBe(200);
    const formHtml = await formPage.text();
    expect(formHtml).toContain('Noite de jazz');

    const response = await client.post(`/listings/${VENUE_SLUG}/${LISTING_SLUG}`, {
      _csrf: csrfToken(formHtml),
      listingId: String(listingId),
    });

    expect(response.status).toBe(302);
    expect(response.headers.get('location')).toBe('/');
    expect(db.prepare('SELECT state FROM application WHERE artist_username = ? AND listing_id = ?')
      .get('artist1', listingId)).toEqual({ state: 'PENDING' });
  });

  it('UC09: rejects a duplicate application and rejects a listing past its deadline', async () => {
    await loginAs('artist1');
    const formPage = await client.get(`/listings/${VENUE_SLUG}/${LISTING_SLUG}`);
    const token = csrfToken(await formPage.text());
    const applicationPath = `/listings/${VENUE_SLUG}/${LISTING_SLUG}`;

    expect((await client.post(applicationPath, { _csrf: token, listingId: String(listingId) })).status).toBe(302);
    expect((await client.post(applicationPath, { _csrf: token, listingId: String(listingId) })).status).toBe(400);

    const home = await client.get('/');
    const expiredResponse = await client.post(`/listings/${VENUE_SLUG}/prazoultrapassado`, {
      _csrf: csrfToken(await home.text()),
      listingId: String(expiredListingId),
    });
    expect(expiredResponse.status).toBe(400);
    expect(countApplications()).toBe(1);
  });

  it('UC09: rejects a request without a CSRF token without changing the database', async () => {
    await loginAs('artist1');
    const response = await client.post(`/listings/${VENUE_SLUG}/${LISTING_SLUG}`, {
      listingId: String(listingId),
    });

    expect(response.status).toBe(403);
    expect(countApplications()).toBe(0);
  });

  it('UC09: denies a venue from submitting an artist application', async () => {
    await loginAs('venue1');
    const listingsPage = await client.get('/listings');
    const response = await client.post(`/listings/${VENUE_SLUG}/${LISTING_SLUG}`, {
      _csrf: csrfToken(await listingsPage.text()),
      listingId: String(listingId),
    });

    expect(response.status).toBe(403);
    expect(countApplications()).toBe(0);
  });

  it('UC11: venue accepts a received application and the response reflects all state changes', async () => {
    const acceptedApplicationId = insertApplication('artist1');
    insertApplication('artist2');
    await loginAs('venue1');

    const applicationsPath = `/venues/${VENUE_SLUG}/listings/${listingId}/applications`;
    const page = await client.get(applicationsPath);
    expect(page.status).toBe(200);
    const html = await page.text();
    expect(html).toContain('Artista Um');
    expect(html).toContain('Aceitar candidatura');

    const response = await client.post(`/applications/${acceptedApplicationId}/acceptance`, {
      _csrf: csrfToken(html),
    });
    expect(response.status).toBe(302);
    expect(response.headers.get('location')).toBe(`${applicationsPath}?acceptance=success`);

    const resultPage = await client.get(`${applicationsPath}?acceptance=success`);
    expect(resultPage.status).toBe(200);
    expect(await resultPage.text()).toContain('Candidatura aceite');
    expect(applicationState(acceptedApplicationId)).toBe('ACCEPTED');
    expect(db.prepare('SELECT state FROM application WHERE artist_username = ? AND listing_id = ?')
      .get('artist2', listingId)).toEqual({ state: 'SUSPENDED' });
    expect(db.prepare('SELECT state FROM listing WHERE id = ?').get(listingId)).toEqual({ state: 'AGREED' });
    expect(db.prepare('SELECT state FROM agreement WHERE application_id = ?').get(acceptedApplicationId))
      .toEqual({ state: 'ACTIVE' });
  });

  it('UC11: denies artists and hides another venue’s application', async () => {
    const applicationId = insertApplication('artist1');
    await loginAs('artist2');
    const artistHome = await client.get('/');
    const forbiddenAcceptance = await client.post(`/applications/${applicationId}/acceptance`, {
      _csrf: csrfToken(await artistHome.text()),
    });
    expect(forbiddenAcceptance.status).toBe(403);

    await loginAs('venue2');
    const venueListings = await client.get('/listings');
    const foreignAcceptance = await client.post(`/applications/${applicationId}/acceptance`, {
      _csrf: csrfToken(await venueListings.text()),
    });
    expect(foreignAcceptance.status).toBe(404);
    expect(applicationState(applicationId)).toBe('PENDING');
    expect(db.prepare('SELECT COUNT(*) AS count FROM agreement').get()).toEqual({ count: 0 });
  });

  async function loginAs(username: string): Promise<void> {
    const loginPage = await client.get('/login');
    const response = await client.post('/login', {
      _csrf: csrfToken(await loginPage.text()),
      username,
      password: PASSWORD,
    });
    expect(response.status).toBe(302);
    expect(response.headers.get('location')).toBe('/');
  }

  function insertUser(username: string, name: string, accountType: 'VENUE' | 'ARTIST'): void {
    db.prepare(`INSERT INTO user (username, name, email, password_hash, account_type)
      VALUES (?, ?, ?, ?, ?)`).run(username, name, `${username}@example.test`, bcrypt.hashSync(PASSWORD, 4), accountType);
  }

  function insertListing(title: string, daysFromNow: number): number {
    const startsAt = new Date(Date.now() + daysFromNow * 24 * 60 * 60 * 1000);
    const endsAt = new Date(startsAt.getTime() + 2 * 60 * 60 * 1000);
    const result = db.prepare(`INSERT INTO listing
      (state, title, description, location, payment, starts_at, ends_at, allows_counter_offer, venue_username)
      VALUES ('OPEN', ?, 'Test listing', 'Porto', 100, ?, ?, 0, 'venue1')`)
      .run(title, startsAt.toISOString(), endsAt.toISOString());
    return Number(result.lastInsertRowid);
  }

  function insertApplication(artistUsername: string): number {
    const result = db.prepare(`INSERT INTO application (state, listing_id, artist_username)
      VALUES ('PENDING', ?, ?)`).run(listingId, artistUsername);
    return Number(result.lastInsertRowid);
  }

  function applicationState(id: number): string {
    return (db.prepare('SELECT state FROM application WHERE id = ?').get(id) as { state: string }).state;
  }

  function countApplications(): number {
    return (db.prepare('SELECT COUNT(*) AS count FROM application').get() as { count: number }).count;
  }
});

function csrfToken(html: string): string {
  const token = html.match(/name="_csrf" value="([a-f0-9]+)"/)?.[1];
  if (!token) throw new Error('Rendered form did not contain a CSRF token');
  return token;
}
