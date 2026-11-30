// Repositório de anúncios em SQL (RepositorioAnuncioSQL). Iteração 3, 6.3 e Figura 22: implementa ListingRepository sobre SQLite.
import Database from 'better-sqlite3';
import { Listing } from '../domain/entities/Listing';
import { ListingRepository } from './ListingRepository';

export class ListingRepositorySql implements ListingRepository {
  constructor(private readonly db: Database.Database) {}

  /** SELECT na tabela listing; converte a linha em Listing (conversão fora do domínio, 6.3). */
  get(listingId: number): Listing | null {
    throw new Error('Not implemented');
  }

  /** UPDATE do estado do anúncio. */
  update(listing: Listing): boolean {
    throw new Error('Not implemented');
  }
}