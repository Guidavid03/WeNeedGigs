// Consultas de leitura em SQL (sem equivalente na Iteração 3). Implementa ConsultationRepository sobre SQLite.
import Database from 'better-sqlite3';
import { ListingData } from '../domain/dtos/ListingData';
import { ReceivedApplicationData } from '../domain/dtos/ReceivedApplicationData';
import { ConsultationRepository } from './ConsultationRepository';

export class ConsultationRepositorySql implements ConsultationRepository {
  constructor(private readonly db: Database.Database) {}

  /** SELECT em listing, devolvendo apenas o que a vista precisa (id, título, pagamento, permite contraproposta). */
  getListingData(listingId: number): ListingData | null {
    throw new Error('Not implemented');
  }

  /** SELECT em application junto a user: id, nome do Artista e contraproposta. */
  getReceivedApplicationData(applicationId: number): ReceivedApplicationData | null {
    throw new Error('Not implemented');
  }
}