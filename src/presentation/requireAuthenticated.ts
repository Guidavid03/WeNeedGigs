// Apresentação (authentication middleware; no direct class in Iteration 3): redirects requests without a signed-in user.
import { NextFunction, Request, Response } from 'express';

/** Requires a signed-in account without restricting its account type. */
export function requireAuthenticated(request: Request, response: Response, next: NextFunction): void {
  if (request.session.username === undefined) {
    response.redirect('/login');
    return;
  }
  next();
}
