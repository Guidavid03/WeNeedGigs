// Apresentação (LoginPresenter; support for UC02, outside the Iteration 3 implementation scope): authenticates the user and stores identity in the session.
import { Request, Response } from 'express';
import { AuthenticationService } from '../domain/services/AuthenticationService';

export class LoginPresenter {
  constructor(private readonly authenticationService: AuthenticationService) {}

  /** GET /login. */
  showForm(_request: Request, response: Response): void {
    response.render('login', { message: null });
  }

  /** POST /login: the session is regenerated on sign-in to prevent session fixation. */
  login(request: Request, response: Response): void {
    const username = String(request.body?.username ?? '');
    const password = String(request.body?.password ?? '');
    const user = this.authenticationService.authenticate(username, password);
    if (user === null) {
      response.status(401).render('login', { message: 'Credenciais inválidas.' });
      return;
    }
    request.session.regenerate((error) => {
      if (error) {
        response.status(500).send('Erro de sessão.');
        return;
      }
      request.session.username = user.username;
      request.session.accountType = user.accountType;
      response.redirect('/');
    });
  }

  /** POST /logout. */
  logout(request: Request, response: Response): void {
    request.session.destroy(() => response.redirect('/login'));
  }
}
