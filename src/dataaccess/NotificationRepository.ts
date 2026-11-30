// Repositório de notificações (RepositorioNotificacao). Iteração 3, 4.4 e Figura 15: interface de registo das notificações.
import { Notification } from '../domain/entities/Notification';

export interface NotificationRepository {
  /** Inserir (inserir): guarda a notificação e devolve o identificador. */
  insert(notification: Notification): number;
}