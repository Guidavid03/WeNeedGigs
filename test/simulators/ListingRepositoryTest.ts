// Repositório de anúncios de teste (RepositorioAnuncioTeste). Iteração 3, 6.6: guarda os anúncios em memória.
import { ListingRepository } from '../../src/dataaccess/ListingRepository';
import { Listing } from '../../src/domain/entities/Listing';

export class ListingRepositoryTest implements ListingRepository {
  /** Só existe no simulador: prepara o cenário (Figura 25, passo 7). */
  insert(listing: Listing): void {
    throw new Error('Not implemented');
  }

  get(listingId: number): Listing | null {
    throw new Error('Not implemented');
  }

  update(listing: Listing): boolean {
    throw new Error('Not implemented');
  }
}