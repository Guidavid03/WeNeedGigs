// Acesso a dados (ConsultationRepository; no direct equivalent in Iteration 3): supplies read data for the current pages (UC08/UC10 support).
import { ListingData } from '../domain/dtos/ListingData';
import { ReceivedApplicationData } from '../domain/dtos/ReceivedApplicationData';
import { ArtistApplicationData } from '../domain/dtos/ArtistApplicationData';
import { VenueListingData } from '../domain/dtos/VenueListingData';
import { ApplicationDetailsData } from '../domain/dtos/ApplicationDetailsData';

export interface ConsultationRepository {
  /** Listing data to show to the Artist (UC08, 4.1). */
  getListingData(listingId: number): ListingData | null;
  /** Open listings for the shared listing search page. */
  listOpenListings(earliestStart: Date): ListingData[];
  /** Applications submitted by one Artist, including their current states. */
  listArtistApplications(artistUsername: string): ArtistApplicationData[];
  /** All listings published by a Venue, including the number of applications received. */
  listVenueListings(venueUsername: string, earliestStart: Date): VenueListingData[];
  /** One listing owned by a Venue. */
  getVenueListingData(listingId: number, venueUsername: string, earliestStart: Date): VenueListingData | null;
  /** Number of active Agreements belonging to a Venue's listings. */
  countActiveAgreements(venueUsername: string): number;
  /** All applications for one listing owned by a Venue. */
  listApplicationsForListing(listingId: number, venueUsername: string): ReceivedApplicationData[];
  /** Application and Listing details, only when the listing belongs to the Venue requesting them. */
  getApplicationDetails(applicationId: number, venueUsername: string): ApplicationDetailsData | null;
}
