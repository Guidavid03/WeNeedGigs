// SQL listing repository (RepositorioAnuncioSQL). Iteration 3, 6.3 and Figure 22: implements ListingRepository on SQLite.
import Database from 'better-sqlite3';
import { Listing } from '../domain/entities/Listing';
import { ListingState } from '../domain/entities/ListingState';
import { ListingRepository } from './ListingRepository';

type ListingRow = {
  id: number;
  state: string;
  starts_at: string;
  allows_counter_offer: number;
  venue_username: string;
};

export class ListingRepositorySql implements ListingRepository {
  constructor(private readonly db: Database.Database) {}

  /** Converts the row into a Listing; the conversion stays outside the domain (6.3). */
  get(listingId: number): Listing | null {
    const row = this.db
      .prepare('SELECT id, state, starts_at, allows_counter_offer, venue_username FROM listing WHERE id = ?')
      .get(listingId) as ListingRow | undefined;
    if (row === undefined) return null;
    return new Listing(
      row.id,
      row.state as ListingState,
      new Date(row.starts_at),
      row.allows_counter_offer === 1,
      row.venue_username,
    );
  }

  update(listing: Listing): boolean {
    const result = this.db
      .prepare('UPDATE listing SET state = ? WHERE id = ?')
      .run(listing.getState(), listing.getId());
    return result.changes === 1;
  }
}