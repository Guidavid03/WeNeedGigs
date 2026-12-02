import { ListingState } from '../entities/ListingState';

/** A Venue's listing summary, including its received application count. */
export type VenueListingData = {
  readonly id: number;
  readonly title: string;
  readonly payment: number;
  readonly startsAt: Date;
  readonly state: ListingState;
  readonly applicationCount: number;
};
