// Serviço de notificações (ServicoNotificacao). Iteração 3, 4.4: cria e regista notificações; partilhado pelos dois casos.
import { NotificationRepository } from '../../dataaccess/NotificationRepository';
import { Listing } from '../entities/Listing';
import { NotificationType } from '../entities/NotificationType';
import { Clock } from './Clock';

export class NotificationService {
  constructor(
    private readonly notificationRepository: NotificationRepository,
    private readonly clock: Clock,
  ) {}

  /**
   * Notificar (notificar): cria uma Notification com o instante do Clock e regista-a no repositório.
   * Devolve true se o registo foi feito.
   */
  notify(type: NotificationType, recipient: string, listing: Listing): boolean {
    throw new Error('Not implemented');
  }
}