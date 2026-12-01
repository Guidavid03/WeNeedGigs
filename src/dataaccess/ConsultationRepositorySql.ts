// SQL read queries (no equivalent in Iteration 3). Implements ConsultationRepository on SQLite, standing in for UC08 and UC10.
import Database from 'better-sqlite3';
import { ListingData } from '../domain/dtos/ListingData';
import { ReceivedApplicationData } from '../domain/dtos/ReceivedApplicationData';
import { ConsultationRepository } from './ConsultationRepository';

type ListingRow = { id: number; title: string; payment: number; allows_counter_offer: number };
type ReceivedRow = { id: number; artist_name: string; counter_offer: number | null };

const LISTING_COLUMNS = 'id, title, payment, allows_counter_offer';
const RECEIVED_SELECT = `
  SELECT a.id, u.name AS artist_name, a.counter_offer
  FROM application a
  JOIN user u ON u.username = a.artist_username
  JOIN listing l ON l.id = a.listing_id`;

export class ConsultationRepositorySql implements ConsultationRepository {
  constructor(private readonly db: Database.Database) {}

  getListingData(listingId: number): ListingData | null {
    const row = this.db
      .prepare(`SELECT ${LISTING_COLUMNS} FROM listing WHERE id = ?`)
      .get(listingId) as ListingRow | undefined;
    return row === undefined ? null : this.toListingData(row);
  }

  getReceivedApplicationData(applicationId: number): ReceivedApplicationData | null {
    const row = this.db.prepare(`${RECEIVED_SELECT} WHERE a.id = ?`).get(applicationId) as
      | ReceivedRow
      | undefined;
    return row === undefined ? null : this.toReceivedData(row);
  }

  listOpenListings(): ListingData[] {
    const rows = this.db
      .prepare(`SELECT ${LISTING_COLUMNS} FROM listing WHERE state = 'OPEN' ORDER BY starts_at`)
      .all() as ListingRow[];
    return rows.map((row) => this.toListingData(row));
  }

  listPendingApplications(venueUsername: string): ReceivedApplicationData[] {
    const rows = this.db
      .prepare(`${RECEIVED_SELECT} WHERE l.venue_username = ? AND a.state = 'PENDING' ORDER BY a.id`)
      .all(venueUsername) as ReceivedRow[];
    return rows.map((row) => this.toReceivedData(row));
  }

  private toListingData(row: ListingRow): ListingData {
    return {
      id: row.id,
      title: row.title,
      payment: row.payment,
      allowsCounterOffer: row.allows_counter_offer === 1,
    };
  }

  private toReceivedData(row: ReceivedRow): ReceivedApplicationData {
    return { id: row.id, artistName: row.artist_name, counterOffer: row.counter_offer };
  }
}