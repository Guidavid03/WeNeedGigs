// Listing (Anuncio). Iteration 3, 2.1 and 4.3: a gig published by a Venue; applies the rules that depend on its own state.
import { ListingState } from './ListingState';

const MS_PER_DAY = 24 * 60 * 60 * 1000;

/** Days before the performance after which applications can no longer be made or accepted. */
export const DEADLINE_DAYS = 7;

export type ListingDetails = {
  readonly title: string;
  readonly description: string;
  readonly location: string;
  readonly endsAt: Date;
  readonly payment: number;
  readonly genres: readonly string[];
  readonly numberElements: number | null;
  readonly material: string | null;
};

export class Listing {
  constructor(
    private readonly id: number,
    private state: ListingState,
    private readonly startsAt: Date,
    private readonly allowsCounterOffer: boolean,
    private readonly venueUsername: string,
    private readonly details: ListingDetails = {
      title: 'Anúncio',
      description: '',
      location: 'A definir',
      endsAt: startsAt,
      payment: 0,
      genres: ['Música ao vivo'],
      numberElements: null,
      material: null,
    },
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

  getTitle(): string { return this.details.title; }
  getDescription(): string { return this.details.description; }
  getLocation(): string { return this.details.location; }
  getEndsAt(): Date { return this.details.endsAt; }
  getPayment(): number { return this.details.payment; }
  getGenres(): readonly string[] { return this.details.genres; }
  getNumberElements(): number | null { return this.details.numberElements; }
  getMaterial(): string | null { return this.details.material; }

  /** Deadline (prazoLimite, derived attribute, 2.1): one week before startsAt. */
  deadline(): Date {
    return new Date(this.startsAt.getTime() - DEADLINE_DAYS * MS_PER_DAY);
  }

  /** Is open (estaAberto, 4.3): state OPEN and deadline not yet reached. Realises the guard «before the deadline». */
  isOpen(now: Date): boolean {
    return this.state === ListingState.OPEN && now.getTime() < this.deadline().getTime();
  }

  /** Accepts application (aceitaCandidatura, 4.3): is open and, if a counter offer exists, the listing allows it. */
  acceptsApplication(counterOffer: number | null, now: Date): boolean {
    if (!this.isOpen(now)) return false;
    return counterOffer === null || this.allowsCounterOffer;
  }

  /** Agree (acordar, 4.3): transition OPEN -> AGREED. */
  agree(): void {
    if (this.state !== ListingState.OPEN) {
      throw new Error(`Listing ${this.id} is not open`);
    }
    this.state = ListingState.AGREED;
  }
}
