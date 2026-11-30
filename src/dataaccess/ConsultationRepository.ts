// Consultas de leitura (sem equivalente na Iteração 3). Mínimo que substitui os UC08 e UC10, que fornecem os dados às páginas.
import { ListingData } from '../domain/dtos/ListingData';
import { ReceivedApplicationData } from '../domain/dtos/ReceivedApplicationData';

export interface ConsultationRepository {
  /** Dados do anúncio a apresentar ao Artista (UC08, 4.1). */
  getListingData(listingId: number): ListingData | null;
  /** Dados da candidatura a apresentar ao Espaço, com o nome do Artista e a contraproposta (UC10, 4.1). */
  getReceivedApplicationData(applicationId: number): ReceivedApplicationData | null;
}