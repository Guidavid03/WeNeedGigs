// Tipos de Dados (VenueListingData; read-side extension): summary of a Venue listing and its application count.
import { ListingData } from './ListingData';
import { ListingState } from '../entities/ListingState';

export type VenueListingData = ListingData & {
  readonly state: ListingState;
  readonly applicationCount: number;
  readonly acceptingApplications: boolean;
};
