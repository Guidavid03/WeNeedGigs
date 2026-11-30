// SQL listing repository (RepositorioAnuncioSQL). Iteration 3, 6.3 and Figure 22: implements ListingRepository over SQLite.
import Database from 'better-sqlite3';
import { Listing } from '../domain/entities/Listing';
import { ListingRepository } from './ListingRepository';

export class ListingRepositorySql implements ListingRepository {
  constructor(private readonly db: Database.Database) {}

  /** SELECT on the listing table; maps the row into a Listing (mapping outside the domain, 6.3). */
  get(listingId: number): Listing | null {
    throw new Error('Not implemented');
  }

  /** UPDATE the state of the listing. */
  update(listing: Listing): boolean {
    throw new Error('Not implemented');
  }
}