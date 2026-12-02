import { ListingData } from './ListingData';
import { ListingState } from '../entities/ListingState';

/** A Venue's listing summary, including its received application count. */
export type VenueListingData = ListingData & {
  readonly state: ListingState;
  readonly applicationCount: number;
  readonly acceptingApplications: boolean;
};
