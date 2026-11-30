// SQL read queries (no equivalent in Iteration 3). Implements ConsultationRepository on SQLite, standing in for UC08 and UC10.
import Database from 'better-sqlite3';
import { ListingData } from '../domain/dtos/ListingData';
import { ReceivedApplicationData } from '../domain/dtos/ReceivedApplicationData';
import { ConsultationRepository } from './ConsultationRepository';

export class ConsultationRepositorySql implements ConsultationRepository {
  constructor(private readonly db: Database.Database) {}

  getListingData(listingId: number): ListingData | null {
    const row = this.db
      .prepare('SELECT id, title, payment, allows_counter_offer FROM listing WHERE id = ?')
      .get(listingId) as
      | { id: number; title: string; payment: number; allows_counter_offer: number }
      | undefined;
    if (row === undefined) return null;
    return {
      id: row.id,
      title: row.title,
      payment: row.payment,
      allowsCounterOffer: row.allows_counter_offer === 1,
    };
  }

  getReceivedApplicationData(applicationId: number): ReceivedApplicationData | null {
    const row = this.db
      .prepare(
        `SELECT a.id, u.name AS artist_name, a.counter_offer
         FROM application a JOIN user u ON u.username = a.artist_username WHERE a.id = ?`,
      )
      .get(applicationId) as
      | { id: number; artist_name: string; counter_offer: number | null }
      | undefined;
    if (row === undefined) return null;
    return { id: row.id, artistName: row.artist_name, counterOffer: row.counter_offer };
  }
}