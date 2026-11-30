// Notification (Notificacao). Iteration 3, 2.1 and 4.4: message addressed to a user, always associated with a listing.
import { Listing } from './Listing';
import { NotificationType } from './NotificationType';

const MESSAGES: Record<NotificationType, (listingId: number) => string> = {
  [NotificationType.APPLICATION_RECEIVED]: (id) => `Recebeu uma nova candidatura ao anúncio ${id}.`,
  [NotificationType.APPLICATION_ACCEPTED]: (id) => `A sua candidatura ao anúncio ${id} foi aceite.`,
  [NotificationType.APPLICATIONS_SUSPENDED]: (id) =>
    `A sua candidatura ao anúncio ${id} ficou suspensa porque outra candidatura foi aceite.`,
  [NotificationType.AGREEMENT_CANCELLED]: (id) => `O acordo do anúncio ${id} foi cancelado.`,
  [NotificationType.REVIEWS_AVAILABLE]: (id) => `Já pode avaliar a atuação do anúncio ${id}.`,
  [NotificationType.REVIEW_REMINDER]: (id) => `Ainda não avaliou a atuação do anúncio ${id}.`,
};

export class Notification {
  private readonly message: string;

  /** The entity determines the message from the type and the listing (4.4); callers only say what happened and to whom. */
  constructor(
    private readonly type: NotificationType,
    private readonly recipient: string,
    private readonly listing: Listing,
    private readonly createdAt: Date,
  ) {
    this.message = Notification.buildMessage(type, listing);
  }

  getType(): NotificationType {
    return this.type;
  }

  getRecipient(): string {
    return this.recipient;
  }

  getListing(): Listing {
    return this.listing;
  }

  getMessage(): string {
    return this.message;
  }

  getCreatedAt(): Date {
    return this.createdAt;
  }

  private static buildMessage(type: NotificationType, listing: Listing): string {
    return MESSAGES[type](listing.getId());
  }
}