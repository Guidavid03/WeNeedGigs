// SQL notification repository (RepositorioNotificacaoSQL). Iteration 3, 6.3 and Figure 22: implements NotificationRepository.
import Database from 'better-sqlite3';
import { Notification } from '../domain/entities/Notification';
import { NotificationRepository } from './NotificationRepository';

export class NotificationRepositorySql implements NotificationRepository {
  constructor(private readonly db: Database.Database) {}

  /** INSERT into the notification table. */
  insert(notification: Notification): number {
    throw new Error('Not implemented');
  }
}