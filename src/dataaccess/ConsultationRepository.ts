// Read queries (ConsultasLeitura / ConsultationRepository - no equivalent in Iteration 3). Minimum implementation replacing UC08 and UC10, supplying data to the pages.
import { ListingData } from '../domain/dtos/ListingData';
import { ReceivedApplicationData } from '../domain/dtos/ReceivedApplicationData';

export interface ConsultationRepository {
  /** Listing data to display to the Artist (UC08, 4.1). */
  getListingData(listingId: number): ListingData | null;
  /** Application data to display to the Venue, including the Artist's name and counterproposal (UC10, 4.1). */
  getReceivedApplicationData(applicationId: number): ReceivedApplicationData | null;
}