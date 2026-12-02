// Consultation service (no equivalent in Iteration 3). Gives the pages the DTOs that UC08 and UC10 would produce.
import { ConsultationRepository } from '../../dataaccess/ConsultationRepository';
import { ListingData } from '../dtos/ListingData';
import { ReceivedApplicationData } from '../dtos/ReceivedApplicationData';
import { ArtistApplicationData } from '../dtos/ArtistApplicationData';
import { VenueListingData } from '../dtos/VenueListingData';
import { ApplicationDetailsData } from '../dtos/ApplicationDetailsData';
import { Clock } from './Clock';
import { DEADLINE_DAYS } from '../entities/Listing';

const MS_PER_DAY = 24 * 60 * 60 * 1000;

export class ConsultationService {
  constructor(
    private readonly consultationRepository: ConsultationRepository,
    private readonly clock: Clock,
  ) {}

  getListingData(listingId: number): ListingData | null {
    return this.consultationRepository.getListingData(listingId);
  }

  getApplicationDetails(applicationId: number, venueUsername: string): ApplicationDetailsData | null {
    return this.consultationRepository.getApplicationDetails(applicationId, venueUsername);
  }

  listOpenListings(): ListingData[] {
    const earliestStart = new Date(this.clock.now().getTime() + DEADLINE_DAYS * MS_PER_DAY);
    return this.consultationRepository.listOpenListings(earliestStart);
  }

  listArtistApplications(artistUsername: string): ArtistApplicationData[] {
    return this.consultationRepository.listArtistApplications(artistUsername);
  }

  listVenueListings(venueUsername: string): VenueListingData[] {
    return this.consultationRepository.listVenueListings(venueUsername, this.earliestStart());
  }

  getVenueListingData(listingId: number, venueUsername: string): VenueListingData | null {
    return this.consultationRepository.getVenueListingData(listingId, venueUsername, this.earliestStart());
  }

  countActiveAgreements(venueUsername: string): number {
    return this.consultationRepository.countActiveAgreements(venueUsername);
  }

  listApplicationsForListing(listingId: number, venueUsername: string): ReceivedApplicationData[] {
    return this.consultationRepository.listApplicationsForListing(listingId, venueUsername);
  }

  private earliestStart(): Date {
    return new Date(this.clock.now().getTime() + DEADLINE_DAYS * MS_PER_DAY);
  }
}
