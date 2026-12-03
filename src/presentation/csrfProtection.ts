// ProteçãoCSRF (CSRF protection; not named in Iteration 3): validates synchronizer tokens on state-changing requests.
import { randomBytes, timingSafeEqual } from 'crypto';
import { NextFunction, Request, Response } from 'express';

const STATE_CHANGING_METHODS = new Set(['POST', 'PUT', 'PATCH', 'DELETE']);

export function csrfProtection(request: Request, response: Response, next: NextFunction): void {
  let token = request.session.csrfToken;
  if (!token) {
    token = randomBytes(32).toString('hex');
    request.session.csrfToken = token;
  }
  response.locals.csrfToken = token;

  if (!STATE_CHANGING_METHODS.has(request.method)) {
    next();
    return;
  }

  const submitted = request.body?._csrf;
  const expectedBuffer = Buffer.from(token, 'hex');
  const submittedBuffer = typeof submitted === 'string' ? Buffer.from(submitted, 'hex') : Buffer.alloc(0);
  if (expectedBuffer.length !== submittedBuffer.length || !timingSafeEqual(expectedBuffer, submittedBuffer)) {
    response.status(403).send('Invalid or missing CSRF token.');
    return;
  }

  next();
}
