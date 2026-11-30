// Listing repository (RepositorioAnuncio). Iteration 3, 4.2 and Figure 13: access interface for listings.
import { Listing } from '../domain/entities/Listing';

export interface ListingRepository {
  /** Get (obter): returns the listing or null if it does not exist. */
  get(listingId: number): Listing | null;
  /** Update (atualizar): saves the state of the listing. */
  update(listing: Listing): boolean;
}