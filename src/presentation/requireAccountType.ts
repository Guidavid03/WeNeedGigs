// Access control (no direct name in Iteration 3). Iteration 3, 6.2 and 6.5: middleware run before the presenter, restricts each operation to an account type (RNF02).
import { NextFunction, Request, Response } from 'express';

export function requireAccountType(accountType: 'VENUE' | 'ARTIST') {
  return (request: Request, response: Response, next: NextFunction): void => {
    if (request.session.username === undefined) {
      response.redirect('/login');
      return;
    }
    if (request.session.accountType !== accountType) {
      response.status(403).send('Acesso não permitido.');
      return;
    }
    next();
  };
}