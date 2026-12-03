// Tipos de Dados (ArtistApplicationData; read-side extension): summary of an Artist's application for the home page.
import { ApplicationState } from '../entities/ApplicationState';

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
