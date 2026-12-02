// Read queries (no equivalent in Iteration 3). Minimum that stands in for UC08 and UC10, which supply the data to the pages.
import { ListingData } from '../domain/dtos/ListingData';
import { ReceivedApplicationData } from '../domain/dtos/ReceivedApplicationData';
import { ArtistApplicationData } from '../domain/dtos/ArtistApplicationData';
import { VenueListingData } from '../domain/dtos/VenueListingData';

export interface ConsultationRepository {
  /** Listing data to show to the Artist (UC08, 4.1). */
  getListingData(listingId: number): ListingData | null;
  /** Open listings for the shared listing search page. */
  listOpenListings(): ListingData[];
  /** Applications submitted by one Artist, including their current states. */
  listArtistApplications(artistUsername: string): ArtistApplicationData[];
  /** All listings published by a Venue, including the number of applications received. */
  listVenueListings(venueUsername: string): VenueListingData[];
  /** One listing owned by a Venue. */
  getVenueListingData(listingId: number, venueUsername: string): VenueListingData | null;
  /** All applications for one listing owned by a Venue. */
  listApplicationsForListing(listingId: number, venueUsername: string): ReceivedApplicationData[];
  /** Application data, only when it belongs to the Venue requesting it. */
  getReceivedApplicationData(applicationId: number, venueUsername: string): ReceivedApplicationData | null;
}
