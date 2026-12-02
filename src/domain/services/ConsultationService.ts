// Consultation service (no equivalent in Iteration 3). Gives the pages the DTOs that UC08 and UC10 would produce.
import { ConsultationRepository } from '../../dataaccess/ConsultationRepository';
import { ListingData } from '../dtos/ListingData';
import { ReceivedApplicationData } from '../dtos/ReceivedApplicationData';
import { ArtistApplicationData } from '../dtos/ArtistApplicationData';
import { VenueListingData } from '../dtos/VenueListingData';

export class ConsultationService {
  constructor(private readonly consultationRepository: ConsultationRepository) {}

  getListingData(listingId: number): ListingData | null {
    return this.consultationRepository.getListingData(listingId);
  }

  getReceivedApplicationData(applicationId: number, venueUsername: string): ReceivedApplicationData | null {
    return this.consultationRepository.getReceivedApplicationData(applicationId, venueUsername);
  }

  listOpenListings(): ListingData[] {
    return this.consultationRepository.listOpenListings();
  }

  listArtistApplications(artistUsername: string): ArtistApplicationData[] {
    return this.consultationRepository.listArtistApplications(artistUsername);
  }

  listVenueListings(venueUsername: string): VenueListingData[] {
    return this.consultationRepository.listVenueListings(venueUsername);
  }

  getVenueListingData(listingId: number, venueUsername: string): VenueListingData | null {
    return this.consultationRepository.getVenueListingData(listingId, venueUsername);
  }

  listApplicationsForListing(listingId: number, venueUsername: string): ReceivedApplicationData[] {
    return this.consultationRepository.listApplicationsForListing(listingId, venueUsername);
  }
}
