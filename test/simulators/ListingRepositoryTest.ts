// Test listing repository (RepositorioAnuncioTeste). Iteration 3, 6.6: stores listings in memory.
import { ListingRepository } from '../../src/dataaccess/ListingRepository';
import { Listing } from '../../src/domain/entities/Listing';

export class ListingRepositoryTest implements ListingRepository {
  private readonly listings = new Map<number, Listing>();

  /** Simulator only: prepares the scenario (Figure 25, step 7). */
  insert(listing: Listing): void {
    this.listings.set(listing.getId(), listing);
  }

  get(listingId: number): Listing | null {
    return this.listings.get(listingId) ?? null;
  }

  update(listing: Listing): boolean {
    this.listings.set(listing.getId(), listing);
    return true;
  }
}