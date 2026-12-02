// SQL application repository (RepositorioCandidaturaSQL). Iteration 3, 6.3 and Figure 22: implements ApplicationRepository.
import Database from 'better-sqlite3';
import { Application } from '../domain/entities/Application';
import { ApplicationState } from '../domain/entities/ApplicationState';
import { Listing } from '../domain/entities/Listing';
import { ListingState } from '../domain/entities/ListingState';
import { ListingDetails } from '../domain/entities/Listing';
import { ApplicationRepository } from './ApplicationRepository';

type ApplicationRow = {
  id: number;
  state: string;
  artist_username: string;
  counter_offer: number | null;
  listing_id: number;
  listing_state: string;
  starts_at: string;
  ends_at: string;
  allows_counter_offer: number;
  venue_username: string;
  title: string;
  description: string;
  location: string;
  payment: number;
  genres: string;
  number_elements: number | null;
  material: string | null;
};

const SELECT_WITH_LISTING = `
  SELECT a.id, a.state, a.artist_username, a.counter_offer,
         l.id AS listing_id, l.state AS listing_state, l.starts_at,
         l.ends_at, l.allows_counter_offer, l.venue_username, l.title, l.description,
         l.location, l.payment, l.number_elements, l.material,
         COALESCE(GROUP_CONCAT(DISTINCT g.genre), '') AS genres
  FROM application a
  JOIN listing l ON l.id = a.listing_id
  LEFT JOIN listing_genre g ON g.listing_id = l.id`;

export class ApplicationRepositorySql implements ApplicationRepository {
  constructor(private readonly db: Database.Database) {}

  insert(application: Application): number {
    const result = this.db
      .prepare(
        'INSERT INTO application (state, listing_id, artist_username, counter_offer) VALUES (?, ?, ?, ?)',
      )
      .run(
        application.getState(),
        application.getListing().getId(),
        application.getArtistUsername(),
        application.getCounterOffer(),
      );
    const id = Number(result.lastInsertRowid);
    application.assignId(id);
    return id;
  }

  /** Joins the listing to rebuild the Application with its Listing. */
  get(applicationId: number): Application | null {
    const row = this.db.prepare(`${SELECT_WITH_LISTING} WHERE a.id = ? GROUP BY a.id`).get(applicationId) as
      | ApplicationRow
      | undefined;
    return row === undefined ? null : this.toApplication(row);
  }

  /** Saves several applications together: all or none (RNF08). Nested inside the service transaction, it is a savepoint. */
  update(applications: Application[]): boolean {
    const statement = this.db.prepare('UPDATE application SET state = ? WHERE id = ?');
    return this.db.transaction(() =>
      applications.every((a) => statement.run(a.getState(), a.getId()).changes === 1),
    )();
  }

  hasActive(username: string, listingId: number): boolean {
    const row = this.db
      .prepare('SELECT 1 FROM application WHERE artist_username = ? AND listing_id = ? AND state <> ? LIMIT 1')
      .get(username, listingId, ApplicationState.CLOSED);
    return row !== undefined;
  }

  getOtherPending(application: Application): Application[] {
    const rows = this.db
      .prepare(`${SELECT_WITH_LISTING} WHERE a.listing_id = ? AND a.id <> ? AND a.state = ? GROUP BY a.id`)
      .all(application.getListing().getId(), application.getId(), ApplicationState.PENDING) as ApplicationRow[];
    return rows.map((row) => this.toApplication(row));
  }

  private toApplication(row: ApplicationRow): Application {
    const listing = new Listing(
      row.listing_id,
      row.listing_state as ListingState,
      new Date(row.starts_at),
      row.allows_counter_offer === 1,
      row.venue_username,
      this.toListingDetails(row),
    );
    return new Application(
      row.state as ApplicationState,
      listing,
      row.artist_username,
      row.counter_offer,
      row.id,
    );
  }

  private toListingDetails(row: ApplicationRow): ListingDetails {
    return {
      title: row.title,
      description: row.description,
      location: row.location,
      endsAt: new Date(row.ends_at || row.starts_at),
      payment: row.payment,
      genres: row.genres === '' ? ['Música ao vivo'] : row.genres.split(','),
      numberElements: row.number_elements,
      material: row.material,
    };
  }
}
