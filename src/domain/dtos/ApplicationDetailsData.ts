import { ListingData } from './ListingData';
import { ReceivedApplicationData } from './ReceivedApplicationData';
import { ListingState } from '../entities/ListingState';

/** An application and its listing, prepared for the Venue's analysis page. */
export type ApplicationDetailsData = {
  readonly application: ReceivedApplicationData;
  readonly listing: ListingData;
  readonly listingState: ListingState;
};
