// Repositório de notificações de teste (RepositorioNotificacaoTeste). Iteração 3, 6.6: guarda as notificações em memória.
import { NotificationRepository } from '../../src/dataaccess/NotificationRepository';
import { Notification } from '../../src/domain/entities/Notification';

export class NotificationRepositoryTest implements NotificationRepository {
  insert(notification: Notification): number {
    throw new Error('Not implemented');
  }

  /** Só existe no simulador (Figura 24): permite verificar as notificações enviadas. */
  notifications(): Notification[] {
    throw new Error('Not implemented');
  }
}