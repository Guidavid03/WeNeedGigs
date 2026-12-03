// SQL read queries (no equivalent in Iteration 3). Implements ConsultationRepository on SQLite, standing in for UC08 and UC10.
import Database from 'better-sqlite3';
import { ListingData } from '../domain/dtos/ListingData';
import { ReceivedApplicationData } from '../domain/dtos/ReceivedApplicationData';
import { ArtistApplicationData } from '../domain/dtos/ArtistApplicationData';
import { ApplicationState } from '../domain/entities/ApplicationState';
import { ListingState } from '../domain/entities/ListingState';
import { VenueListingData } from '../domain/dtos/VenueListingData';
import { ApplicationDetailsData } from '../domain/dtos/ApplicationDetailsData';
import { ConsultationRepository } from './ConsultationRepository';

type ListingRow = {
  id: number;
  title: string;
  description: string;
  location: string;
  venue_name: string;
  payment: number;
  starts_at: string;
  ends_at: string;
  allows_counter_offer: number;
  genres: string;
  number_elements: number | null;
  material: string | null;
};
type ReceivedRow = { id: number; artist_username: string; artist_name: string; counter_offer: number | null; state: string };
type ApplicationDetailsRow = {
  application_id: number;
  artist_username: string;
  artist_name: string;
  counter_offer: number | null;
  application_state: string;
  listing_id: number;
  title: string;
  description: string;
  location: string;
  venue_name: string;
  payment: number;
  starts_at: string;
  ends_at: string;
  allows_counter_offer: number;
  number_elements: number | null;
  material: string | null;
  genres: string;
  listing_state: string;
};
type VenueListingRow = ListingRow & {
  state: string;
  application_count: number;
};
type ArtistApplicationRow = {
  id: number;
  listing_id: number;
  title: string;
  location: string;
  starts_at: string;
  ends_at: string;
  venue_name: string;
  state: string;
};

const LISTING_FIELDS = `
  l.id, l.title, l.description, l.location, venue.name AS venue_name, l.payment, l.starts_at, l.ends_at,
  l.allows_counter_offer, l.number_elements, l.material,
  COALESCE(GROUP_CONCAT(DISTINCT g.genre), '') AS genres`;
const LISTING_FROM = `FROM listing l JOIN user venue ON venue.username = l.venue_username LEFT JOIN listing_genre g ON g.listing_id = l.id`;
const RECEIVED_SELECT = `
  SELECT a.id, a.artist_username, u.name AS artist_name, a.counter_offer, a.state
  FROM application a
  JOIN user u ON u.username = a.artist_username
  JOIN listing l ON l.id = a.listing_id`;

export class ConsultationRepositorySql implements ConsultationRepository {
  constructor(private readonly db: Database.Database) {}

  getListingData(listingId: number): ListingData | null {
    const row = this.db
      .prepare(`SELECT ${LISTING_FIELDS} ${LISTING_FROM} WHERE l.id = ? GROUP BY l.id`)
      .get(listingId) as ListingRow | undefined;
    return row === undefined ? null : this.toListingData(row);
  }

  getApplicationDetails(applicationId: number, venueUsername: string): ApplicationDetailsData | null {
    const row = this.db.prepare(`
      SELECT a.id AS application_id, a.artist_username, u.name AS artist_name,
             a.counter_offer, a.state AS application_state,
             l.id AS listing_id, l.title, l.description, l.location, venue.name AS venue_name, l.payment,
             l.starts_at, l.ends_at, l.allows_counter_offer, l.number_elements, l.material,
             l.state AS listing_state, COALESCE(GROUP_CONCAT(DISTINCT g.genre), '') AS genres
      FROM application a
      JOIN user u ON u.username = a.artist_username
      JOIN listing l ON l.id = a.listing_id
      JOIN user venue ON venue.username = l.venue_username
      LEFT JOIN listing_genre g ON g.listing_id = l.id
      WHERE a.id = ? AND l.venue_username = ?
      GROUP BY a.id`).get(applicationId, venueUsername) as ApplicationDetailsRow | undefined;
    if (row === undefined) return null;

    const listingData = this.toListingData({
      id: row.listing_id,
      title: row.title,
      description: row.description,
      location: row.location,
      venue_name: row.venue_name,
      payment: row.payment,
      starts_at: row.starts_at,
      ends_at: row.ends_at,
      allows_counter_offer: row.allows_counter_offer,
      number_elements: row.number_elements,
      material: row.material,
      genres: row.genres,
    });
    return {
      application: {
        id: row.application_id,
        artistUsername: row.artist_username,
        artistName: row.artist_name,
        counterOffer: row.counter_offer,
        state: row.application_state as ApplicationState,
      },
      listing: listingData,
      listingState: row.listing_state as ListingState,
    };
  }

  listOpenListings(earliestStart: Date): ListingData[] {
    const rows = this.db
      .prepare(`SELECT ${LISTING_FIELDS} ${LISTING_FROM} WHERE l.state = 'OPEN' AND l.starts_at > ? GROUP BY l.id ORDER BY l.starts_at`)
      .all(earliestStart.toISOString()) as ListingRow[];
    return rows.map((row) => this.toListingData(row));
  }

  listArtistApplications(artistUsername: string): ArtistApplicationData[] {
    const rows = this.db
      .prepare(`
        SELECT a.id, a.listing_id, l.title, l.location, l.starts_at, l.ends_at, venue.name AS venue_name, a.state
        FROM application a
        JOIN listing l ON l.id = a.listing_id
        JOIN user venue ON venue.username = l.venue_username
        WHERE a.artist_username = ?
        ORDER BY a.id DESC`)
      .all(artistUsername) as ArtistApplicationRow[];
    return rows.map((row) => ({
      id: row.id,
      listingId: row.listing_id,
      title: row.title,
      location: row.location,
      startsAt: new Date(row.starts_at),
      endsAt: new Date(row.ends_at),
      venueName: row.venue_name,
      state: row.state as ApplicationState,
    }));
  }

  listVenueListings(venueUsername: string, earliestStart: Date): VenueListingData[] {
    const rows = this.db
      .prepare(`
        SELECT ${LISTING_FIELDS}, l.state, COUNT(DISTINCT a.id) AS application_count
        ${LISTING_FROM}
        LEFT JOIN application a ON a.listing_id = l.id
        WHERE l.venue_username = ?
        GROUP BY l.id
        ORDER BY l.starts_at`)
      .all(venueUsername) as VenueListingRow[];
    return rows.map((row) => this.toVenueListingData(row, earliestStart));
  }

  getVenueListingData(listingId: number, venueUsername: string, earliestStart: Date): VenueListingData | null {
    const row = this.db.prepare(`
      SELECT ${LISTING_FIELDS}, l.state, COUNT(DISTINCT a.id) AS application_count
      ${LISTING_FROM}
      LEFT JOIN application a ON a.listing_id = l.id
      WHERE l.id = ? AND l.venue_username = ?
      GROUP BY l.id`).get(listingId, venueUsername) as VenueListingRow | undefined;
    return row === undefined ? null : this.toVenueListingData(row, earliestStart);
  }

  countActiveAgreements(venueUsername: string): number {
    const row = this.db.prepare(`
      SELECT COUNT(*) AS count
      FROM agreement g
      JOIN application a ON a.id = g.application_id
      JOIN listing l ON l.id = a.listing_id
      WHERE l.venue_username = ? AND g.state = 'ACTIVE'`).get(venueUsername) as { count: number };
    return row.count;
  }

  listApplicationsForListing(listingId: number, venueUsername: string): ReceivedApplicationData[] {
    const rows = this.db
      .prepare(`${RECEIVED_SELECT} WHERE l.id = ? AND l.venue_username = ? ORDER BY a.id`)
      .all(listingId, venueUsername) as ReceivedRow[];
    return rows.map((row) => this.toReceivedData(row));
  }

  private toListingData(row: ListingRow): ListingData {
    const startsAt = new Date(row.starts_at);
    return {
      id: row.id,
      title: row.title,
      description: row.description,
      location: row.location,
      venueName: row.venue_name,
      payment: row.payment,
      startsAt,
      endsAt: new Date(row.ends_at),
      deadline: new Date(startsAt.getTime() - 7 * 24 * 60 * 60 * 1000),
      allowsCounterOffer: row.allows_counter_offer === 1,
      genres: row.genres === '' ? [] : row.genres.split(','),
      numberElements: row.number_elements,
      material: row.material,
    };
  }

  private toReceivedData(row: ReceivedRow): ReceivedApplicationData {
    return {
      id: row.id,
      artistUsername: row.artist_username,
      artistName: row.artist_name,
      counterOffer: row.counter_offer,
      state: row.state as ApplicationState,
    };
  }

  private toVenueListingData(row: VenueListingRow, earliestStart: Date): VenueListingData {
    return {
      ...this.toListingData(row),
      state: row.state as ListingState,
      applicationCount: row.application_count,
      acceptingApplications: row.state === ListingState.OPEN && row.starts_at > earliestStart.toISOString(),
    };
  }
}
