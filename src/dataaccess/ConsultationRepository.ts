// Read queries (no equivalent in Iteration 3). Minimum that stands in for UC08 and UC10, which supply the data to the pages.
import { ListingData } from '../domain/dtos/ListingData';
import { ReceivedApplicationData } from '../domain/dtos/ReceivedApplicationData';

export interface ConsultationRepository {
  /** Listing data to show to the Artist (UC08, 4.1). */
  getListingData(listingId: number): ListingData | null;
  /** Application data to show to the Venue, with the Artist's name and counter offer (UC10, 4.1). */
  getReceivedApplicationData(applicationId: number): ReceivedApplicationData | null;
  /** Open listings, for the Artist's home page. */
  listOpenListings(): ListingData[];
  /** Pending applications to the listings of a Venue, for the Venue's home page. */
  listPendingApplications(venueUsername: string): ReceivedApplicationData[];
}