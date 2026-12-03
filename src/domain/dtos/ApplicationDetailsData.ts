// DadosCandidaturaRecebida (ApplicationDetailsData; extended for the current Venue view): application and listing details.
import { ListingData } from './ListingData';
import { ReceivedApplicationData } from './ReceivedApplicationData';
import { ListingState } from '../entities/ListingState';

export type ApplicationDetailsData = {
  readonly application: ReceivedApplicationData;
  readonly listing: ListingData;
  readonly listingState: ListingState;
};
