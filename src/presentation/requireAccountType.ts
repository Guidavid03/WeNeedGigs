// Access control (ControloAcesso). Iteration 3, 6.2 and 6.5: middleware function that restricts each operation by account type (NFR02).
import { NextFunction, Request, Response } from 'express';

/**
- Returns an Express middleware executed before the presenter.
- Without an authenticated session or with a different account type, rejects the request (redirects or responds 403);
- otherwise calls next().
*/
export function requireAccountType(accountType: 'VENUE' | 'ARTIST') {
  return (request: Request, response: Response, next: NextFunction): void => {
    throw new Error('Not implemented');
  };
}