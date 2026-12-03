// Apresentação (account-type middleware; no direct class in Iteration 3): enforces RNF02 before the presenter (sections 6.2 and 6.5).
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
