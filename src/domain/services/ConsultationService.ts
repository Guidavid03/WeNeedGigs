// Consultation service (ServicoConsulta - no equivalent in Iteration 3). Supplies pages with the DTOs that UC08 and UC10 would produce.
import { ConsultationRepository } from '../../dataaccess/ConsultationRepository';
import { ListingData } from '../dtos/ListingData';
import { ReceivedApplicationData } from '../dtos/ReceivedApplicationData';

export class ConsultationService {
  constructor(private readonly consultationRepository: ConsultationRepository) {}

  /** Listing data for the application form; null if it does not exist. */
  getListingData(listingId: number): ListingData | null {
    throw new Error('Not implemented');
  }

  /** Application data for the acceptance page; null if it does not exist. */
  getReceivedApplicationData(applicationId: number): ReceivedApplicationData | null {
    throw new Error('Not implemented');
  }
}