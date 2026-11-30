// Repositório de anúncios (RepositorioAnuncio). Iteração 3, 4.2 e Figura 13: interface de acesso aos anúncios.
import { Listing } from '../domain/entities/Listing';

export interface ListingRepository {
  /** Obter (obter): devolve o anúncio ou null se não existir. */
  get(listingId: number): Listing | null;
  /** Atualizar (atualizar): guarda o estado do anúncio. */
  update(listing: Listing): boolean;
}