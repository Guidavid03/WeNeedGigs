// Apresentação (SessionData; session extension not named in Iteration 3): user identity comes from the authenticated session, not the form.
import 'express-session';

declare module 'express-session' {
  interface SessionData {
    /** Username of the authenticated user. */
    username?: string;
    /** Account type of the authenticated user. */
    accountType?: 'VENUE' | 'ARTIST';
    /** Success message displayed once (Post/Redirect/Get, 6.2). */
    flash?: string;
    /** Synchronizer token used to protect state-changing requests against CSRF. */
    csrfToken?: string;
  }
}
