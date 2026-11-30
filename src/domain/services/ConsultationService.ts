// Serviço de consulta (sem equivalente na Iteração 3). Fornece às páginas os DTOs que os UC08 e UC10 produziriam.
import { ConsultationRepository } from '../../dataaccess/ConsultationRepository';
import { ListingData } from '../dtos/ListingData';
import { ReceivedApplicationData } from '../dtos/ReceivedApplicationData';

export class ConsultationService {
  constructor(private readonly consultationRepository: ConsultationRepository) {}

  /** Dados do anúncio para o formulário de candidatura; null se não existir. */
  getListingData(listingId: number): ListingData | null {
    throw new Error('Not implemented');
  }

  /** Dados da candidatura para a página de aceitação; null se não existir. */
  getReceivedApplicationData(applicationId: number): ReceivedApplicationData | null {
    throw new Error('Not implemented');
  }
}