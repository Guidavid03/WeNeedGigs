// Listing data (DadosAnuncio). Iteration 3, 4.1: listing information displayed to the Artist.
export type ListingData = {
  readonly id: number;
  readonly title: string;
  readonly payment: number;
  readonly startsAt: Date;
  readonly allowsCounterOffer: boolean;
};
