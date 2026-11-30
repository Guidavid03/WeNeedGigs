// SQL notification repository (RepositorioNotificacaoSQL). Iteration 3, 6.3 and Figure 22: implements NotificationRepository.
import Database from 'better-sqlite3';
import { Notification } from '../domain/entities/Notification';
import { NotificationRepository } from './NotificationRepository';

export class NotificationRepositorySql implements NotificationRepository {
  constructor(private readonly db: Database.Database) {}

  insert(notification: Notification): number {
    const result = this.db
      .prepare(
        'INSERT INTO notification (type, recipient, message, created_at, listing_id) VALUES (?, ?, ?, ?, ?)',
      )
      .run(
        notification.getType(),
        notification.getRecipient(),
        notification.getMessage(),
        notification.getCreatedAt().toISOString(),
        notification.getListing().getId(),
      );
    return Number(result.lastInsertRowid);
  }
}