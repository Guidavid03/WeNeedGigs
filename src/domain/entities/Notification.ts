// Notificação (Notificacao). Iteração 3, 2.1 e 4.4: mensagem dirigida a um utilizador, sempre associada a um anúncio.
import { Listing } from './Listing';
import { NotificationType } from './NotificationType';

export class Notification {
  private readonly message: string;

  /**
   * Construtor (Notificacao, 4.4): a mensagem é determinada pela própria entidade a partir do tipo
   * e do anúncio, por isso quem notifica só indica o que aconteceu e a quem.
   */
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

  /**
   * Texto em português por tipo de notificação, com o identificador do anúncio.
   */
  private static buildMessage(type: NotificationType, listing: Listing): string {
    throw new Error('Not implemented');
  }
}