// Notification service (ServicoNotificacao). Iteration 3, 4.4: creates and records notifications; shared by both use cases.
import { NotificationRepository } from '../../dataaccess/NotificationRepository';
import { Listing } from '../entities/Listing';
import { Notification } from '../entities/Notification';
import { NotificationType } from '../entities/NotificationType';
import { Clock } from './Clock';

export class NotificationService {
  constructor(
    private readonly notificationRepository: NotificationRepository,
    private readonly clock: Clock,
  ) {}

  /** Notify (notificar): creates a Notification stamped by the Clock and records it. */
  notify(type: NotificationType, recipient: string, listing: Listing): boolean {
    const notification = new Notification(type, recipient, listing, this.clock.now());
    this.notificationRepository.insert(notification);
    return true;
  }
}