// Anúncio (Anuncio). Iteração 3, 2.1 e 4.3: publicação de um gig por um Espaço; aplica as regras que dependem do seu estado.
import { ListingState } from './ListingState';

export class Listing {
  constructor(
    private readonly id: number,
    private state: ListingState,
    private readonly startsAt: Date,
    private readonly allowsCounterOffer: boolean,
    private readonly venueUsername: string,
  ) {}

  getId(): number {
    return this.id;
  }

  getState(): ListingState {
    return this.state;
  }

  getStartsAt(): Date {
    return this.startsAt;
  }

  getAllowsCounterOffer(): boolean {
    return this.allowsCounterOffer;
  }

  getVenueUsername(): string {
    return this.venueUsername;
  }

  /**
   * Prazo limite (prazoLimite, atributo derivado, 2.1): uma semana antes de startsAt.
   */
  deadline(): Date {
    throw new Error('Not implemented');
  }

  /**
   * Está aberto (estaAberto, 4.3): estado OPEN e prazo limite ainda não atingido (now < deadline).
   * Realiza a guarda «antes do prazo limite» do diagrama de estados.
   */
  isOpen(now: Date): boolean {
    throw new Error('Not implemented');
  }

  /**
   * Aceita candidatura (aceitaCandidatura, 4.3): está aberto e, se existir contraproposta,
   * o anúncio tem de a permitir.
   */
  acceptsApplication(counterOffer: number | null, now: Date): boolean {
    throw new Error('Not implemented');
  }

  /**
   * Acordar (acordar, 4.3): transição OPEN -> AGREED. Falha se o anúncio não estiver OPEN.
   */
  agree(): void {
    throw new Error('Not implemented');
  }
}