// Dados do anúncio (DadosAnuncio). Iteração 3, 4.1: informação do anúncio apresentada ao Artista.
export type ListingData = {
  readonly id: number;
  readonly title: string;
  readonly payment: number;
  readonly allowsCounterOffer: boolean;
};