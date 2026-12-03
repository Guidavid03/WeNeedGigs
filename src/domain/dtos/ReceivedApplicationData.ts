// DadosCandidaturaRecebida (ReceivedApplicationData). Iteration 3, 4.1: application displayed to the Venue.
import { ApplicationState } from '../entities/ApplicationState';

export type ReceivedApplicationData = {
  readonly id: number;
  readonly artistUsername: string;
  readonly artistName: string;
  readonly state: ApplicationState;
};
