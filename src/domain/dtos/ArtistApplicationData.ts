import { ApplicationState } from '../entities/ApplicationState';

/** Application summary shown to its Artist on the home page. */
export type ArtistApplicationData = {
  readonly id: number;
  readonly title: string;
  readonly payment: number;
  readonly startsAt: Date;
  readonly state: ApplicationState;
  readonly counterOffer: number | null;
};
