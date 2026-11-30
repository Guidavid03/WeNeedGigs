// Repositório de notificações em SQL (RepositorioNotificacaoSQL). Iteração 3, 6.3 e Figura 22: implementa NotificationRepository.
import Database from 'better-sqlite3';
import { Notification } from '../domain/entities/Notification';
import { NotificationRepository } from './NotificationRepository';

export class NotificationRepositorySql implements NotificationRepository {
  constructor(private readonly db: Database.Database) {}

  /** INSERT na tabela notification. */
  insert(notification: Notification): number {
    throw new Error('Not implemented');
  }
}