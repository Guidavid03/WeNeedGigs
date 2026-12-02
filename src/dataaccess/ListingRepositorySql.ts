// SQL listing repository (RepositorioAnuncioSQL). Iteration 3, 6.3 and Figure 22: implements ListingRepository on SQLite.
import Database from 'better-sqlite3';
import { Listing } from '../domain/entities/Listing';
import { ListingState } from '../domain/entities/ListingState';
import { ListingRepository } from './ListingRepository';

type ListingRow = {
  id: number;
  state: string;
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

export class ListingRepositorySql implements ListingRepository {
  constructor(private readonly db: Database.Database) {}

  /** Converts the row into a Listing; the conversion stays outside the domain (6.3). */
  get(listingId: number): Listing | null {
    const row = this.db
      .prepare(`
        SELECT l.id, l.state, l.starts_at, l.ends_at, l.allows_counter_offer, l.venue_username,
               l.title, l.description, l.location, l.payment, l.number_elements, l.material,
               COALESCE(GROUP_CONCAT(DISTINCT g.genre), '') AS genres
        FROM listing l
        LEFT JOIN listing_genre g ON g.listing_id = l.id
        WHERE l.id = ?
        GROUP BY l.id`)
      .get(listingId) as ListingRow | undefined;
    if (row === undefined) return null;
    return new Listing(
      row.id,
      row.state as ListingState,
      new Date(row.starts_at),
      row.allows_counter_offer === 1,
      row.venue_username,
      {
        title: row.title,
        description: row.description,
        location: row.location,
        endsAt: new Date(row.ends_at || row.starts_at),
        payment: row.payment,
        genres: row.genres === '' ? ['Música ao vivo'] : row.genres.split(','),
        numberElements: row.number_elements,
        material: row.material,
      },
    );
  }

  update(listing: Listing): boolean {
    const result = this.db
      .prepare('UPDATE listing SET state = ? WHERE id = ?')
      .run(listing.getState(), listing.getId());
    return result.changes === 1;
  }
}
