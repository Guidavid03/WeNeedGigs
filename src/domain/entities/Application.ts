// Candidatura (Candidatura). Iteração 3, 2.1 e 4.3: manifestação de interesse de um Artista num anúncio.
import { Listing } from './Listing';
import { ApplicationState } from './ApplicationState';

export class Application {
  constructor(
    private state: ApplicationState,
    private readonly listing: Listing,
    private readonly artistUsername: string,
    private readonly counterOffer: number | null,
    private id: number = 0,
  ) {}

  getId(): number {
    return this.id;
  }

  getState(): ApplicationState {
    return this.state;
  }

  getListing(): Listing {
    return this.listing;
  }

  getArtistUsername(): string {
    return this.artistUsername;
  }

  getCounterOffer(): number | null {
    return this.counterOffer;
  }

  /**
   * Desvio face à Figura 14: o identificador é gerado no armazenamento, por isso o repositório
   * atribui-o no inserir. Falha se já tiver identificador.
   */
  assignId(id: number): void {
    throw new Error('Not implemented');
  }

  /**
   * Pode ser aceite (podeSerAceite, 4.3): estado PENDING e anúncio aberto (listing.isOpen).
   */
  canBeAccepted(now: Date): boolean {
    throw new Error('Not implemented');
  }

  /**
   * Aceitar (aceitar, 4.3): transição PENDING -> ACCEPTED. Falha se não estiver PENDING.
   */
  accept(): void {
    throw new Error('Not implemented');
  }

  /**
   * Suspender (suspender, 4.3): transição PENDING -> SUSPENDED. Falha se não estiver PENDING.
   */
  suspend(): void {
    throw new Error('Not implemented');
  }
}