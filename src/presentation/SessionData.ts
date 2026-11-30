// Dados da sessão. Iteração 3, 6.2: a identidade do utilizador vem da sessão autenticada, não do formulário.
import 'express-session';

declare module 'express-session' {
  interface SessionData {
    /** Username do utilizador autenticado. */
    username?: string;
    /** Tipo de conta do utilizador autenticado. */
    accountType?: 'VENUE' | 'ARTIST';
    /** Mensagem de sucesso apresentada uma única vez (Post/Redirect/Get, 6.2). */
    flash?: string;
  }
}