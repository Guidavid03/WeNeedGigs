import { ApplicationState } from '../entities/ApplicationState';

// Received application data (DadosCandidaturaRecebida). Iteration 3, 4.1: application displayed to the Venue.
export type ReceivedApplicationData = {
  readonly id: number;
  readonly artistUsername: string;
  readonly artistName: string;
  readonly counterOffer: number | null;
  readonly state: ApplicationState;
};
