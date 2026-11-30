// Controlo de acesso. Iteração 3, 6.2 e 6.5: função intermédia que restringe cada operação ao tipo de conta (RNF02).
import { NextFunction, Request, Response } from 'express';

/**
 * Devolve um middleware do Express executado antes do apresentador.
 * Sem sessão autenticada ou com outro tipo de conta, recusa o pedido (redireciona ou responde 403);
 * caso contrário chama next().
 */
export function requireAccountType(accountType: 'VENUE' | 'ARTIST') {
  return (request: Request, response: Response, next: NextFunction): void => {
    throw new Error('Not implemented');
  };
}