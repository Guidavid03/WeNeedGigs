// Notification repository (RepositorioNotificacao). Iteration 3, 4.4 and Figure 15: persistence interface for notifications.
import { Notification } from '../domain/entities/Notification';

export interface NotificationRepository {
  /** Insert (inserir): stores the notification and returns its identifier. */
  insert(notification: Notification): number;
}