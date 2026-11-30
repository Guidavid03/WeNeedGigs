// Test notification repository (RepositorioNotificacaoTeste). Iteration 3, 6.6: stores notifications in memory.
import { NotificationRepository } from '../../src/dataaccess/NotificationRepository';
import { Notification } from '../../src/domain/entities/Notification';

export class NotificationRepositoryTest implements NotificationRepository {
  private readonly stored: Notification[] = [];

  insert(notification: Notification): number {
    this.stored.push(notification);
    return this.stored.length;
  }

  /** Simulator only (Figure 24): allows checking the notifications sent. */
  notifications(): Notification[] {
    return [...this.stored];
  }
}