// Session data (DadosSessao). Iteration 3, 6.2: user identity comes from the authenticated session, not from the form.
import 'express-session';

declare module 'express-session' {
  interface SessionData {
    /** Username of the authenticated user. */
    username?: string;
    /** Account type of the authenticated user. */
    accountType?: 'VENUE' | 'ARTIST';
    /** Success message displayed once (Post/Redirect/Get, 6.2). */
    flash?: string;
  }
}