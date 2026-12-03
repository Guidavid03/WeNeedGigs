// Listing data (DadosAnuncio). Iteration 3, 4.1: listing information displayed to the Artist.
export type ListingData = {
  readonly id: number;
  readonly title: string;
  readonly description: string;
  readonly location: string;
  readonly venueName: string;
  readonly payment: number;
  readonly startsAt: Date;
  readonly endsAt: Date;
  readonly deadline: Date;
  readonly allowsCounterOffer: boolean;
  readonly genres: readonly string[];
  readonly numberElements: number | null;
  readonly material: string | null;
};
