// Consultation service (no equivalent in Iteration 3). Gives the pages the DTOs that UC08 and UC10 would produce.
import { ConsultationRepository } from '../../dataaccess/ConsultationRepository';
import { ListingData } from '../dtos/ListingData';
import { ReceivedApplicationData } from '../dtos/ReceivedApplicationData';

export class ConsultationService {
  constructor(private readonly consultationRepository: ConsultationRepository) {}

  getListingData(listingId: number): ListingData | null {
    return this.consultationRepository.getListingData(listingId);
  }

  getReceivedApplicationData(applicationId: number): ReceivedApplicationData | null {
    return this.consultationRepository.getReceivedApplicationData(applicationId);
  }

  listOpenListings(): ListingData[] {
    return this.consultationRepository.listOpenListings();
  }

  listPendingApplications(venueUsername: string): ReceivedApplicationData[] {
    return this.consultationRepository.listPendingApplications(venueUsername);
  }
}