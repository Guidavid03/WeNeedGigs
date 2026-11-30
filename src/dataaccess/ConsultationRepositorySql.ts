// SQL read queries (ConsultasLeituraSQL / ConsultationRepositorySql - no equivalent in Iteration 3). Implements ConsultationRepository over SQLite.
import Database from 'better-sqlite3';
import { ListingData } from '../domain/dtos/ListingData';
import { ReceivedApplicationData } from '../domain/dtos/ReceivedApplicationData';
import { ConsultationRepository } from './ConsultationRepository';

export class ConsultationRepositorySql implements ConsultationRepository {
  constructor(private readonly db: Database.Database) {}

  /** SELECT on listing, returning only what the view needs (id, title, payment, allows counterproposal). */
  getListingData(listingId: number): ListingData | null {
    throw new Error('Not implemented');
  }

  /** SELECT on application joined with user: id, Artist's name, and counterproposal. */
  getReceivedApplicationData(applicationId: number): ReceivedApplicationData | null {
    throw new Error('Not implemented');
  }
}