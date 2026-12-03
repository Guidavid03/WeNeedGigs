import { ApplicationState } from '../entities/ApplicationState';

/** Application summary shown to its Artist on the home page. */
export type ArtistApplicationData = {
  readonly id: number;
  readonly listingId: number;
  readonly title: string;
  readonly location: string;
  readonly startsAt: Date;
  readonly endsAt: Date;
  readonly venueName: string;
  readonly state: ApplicationState;
};
