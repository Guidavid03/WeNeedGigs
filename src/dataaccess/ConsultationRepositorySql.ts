// SQL read queries (no equivalent in Iteration 3). Implements ConsultationRepository on SQLite, standing in for UC08 and UC10.
import Database from 'better-sqlite3';
import { ListingData } from '../domain/dtos/ListingData';
import { ReceivedApplicationData } from '../domain/dtos/ReceivedApplicationData';
import { ArtistApplicationData } from '../domain/dtos/ArtistApplicationData';
import { ApplicationState } from '../domain/entities/ApplicationState';
import { ListingState } from '../domain/entities/ListingState';
import { VenueListingData } from '../domain/dtos/VenueListingData';
import { ConsultationRepository } from './ConsultationRepository';

type ListingRow = { id: number; title: string; payment: number; starts_at: string; allows_counter_offer: number };
type ReceivedRow = { id: number; artist_name: string; counter_offer: number | null; state: string };
type VenueListingRow = {
  id: number;
  title: string;
  payment: number;
  starts_at: string;
  state: string;
  application_count: number;
};
type ArtistApplicationRow = {
  id: number;
  title: string;
  payment: number;
  starts_at: string;
  state: string;
  counter_offer: number | null;
};

const LISTING_COLUMNS = 'id, title, payment, starts_at, allows_counter_offer';
const RECEIVED_SELECT = `
  SELECT a.id, u.name AS artist_name, a.counter_offer, a.state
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

  getReceivedApplicationData(applicationId: number, venueUsername: string): ReceivedApplicationData | null {
    const row = this.db.prepare(`${RECEIVED_SELECT} WHERE a.id = ? AND l.venue_username = ?`).get(applicationId, venueUsername) as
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

  listArtistApplications(artistUsername: string): ArtistApplicationData[] {
    const rows = this.db
      .prepare(`
        SELECT a.id, l.title, l.payment, l.starts_at, a.state, a.counter_offer
        FROM application a
        JOIN listing l ON l.id = a.listing_id
        WHERE a.artist_username = ?
        ORDER BY a.id DESC`)
      .all(artistUsername) as ArtistApplicationRow[];
    return rows.map((row) => ({
      id: row.id,
      title: row.title,
      payment: row.payment,
      startsAt: new Date(row.starts_at),
      state: row.state as ApplicationState,
      counterOffer: row.counter_offer,
    }));
  }

  listVenueListings(venueUsername: string): VenueListingData[] {
    const rows = this.db
      .prepare(`
        SELECT l.id, l.title, l.payment, l.starts_at, l.state, COUNT(a.id) AS application_count
        FROM listing l
        LEFT JOIN application a ON a.listing_id = l.id
        WHERE l.venue_username = ?
        GROUP BY l.id
        ORDER BY l.starts_at`)
      .all(venueUsername) as VenueListingRow[];
    return rows.map((row) => this.toVenueListingData(row));
  }

  getVenueListingData(listingId: number, venueUsername: string): VenueListingData | null {
    const row = this.db.prepare(`
      SELECT l.id, l.title, l.payment, l.starts_at, l.state, COUNT(a.id) AS application_count
      FROM listing l
      LEFT JOIN application a ON a.listing_id = l.id
      WHERE l.id = ? AND l.venue_username = ?
      GROUP BY l.id`).get(listingId, venueUsername) as VenueListingRow | undefined;
    return row === undefined ? null : this.toVenueListingData(row);
  }

  listApplicationsForListing(listingId: number, venueUsername: string): ReceivedApplicationData[] {
    const rows = this.db
      .prepare(`${RECEIVED_SELECT} WHERE l.id = ? AND l.venue_username = ? ORDER BY a.id`)
      .all(listingId, venueUsername) as ReceivedRow[];
    return rows.map((row) => this.toReceivedData(row));
  }

  private toListingData(row: ListingRow): ListingData {
    return {
      id: row.id,
      title: row.title,
      payment: row.payment,
      startsAt: new Date(row.starts_at),
      allowsCounterOffer: row.allows_counter_offer === 1,
    };
  }

  private toReceivedData(row: ReceivedRow): ReceivedApplicationData {
    return {
      id: row.id,
      artistName: row.artist_name,
      counterOffer: row.counter_offer,
      state: row.state as ApplicationState,
    };
  }

  private toVenueListingData(row: VenueListingRow): VenueListingData {
    return {
      id: row.id,
      title: row.title,
      payment: row.payment,
      startsAt: new Date(row.starts_at),
      state: row.state as ListingState,
      applicationCount: row.application_count,
    };
  }
}
