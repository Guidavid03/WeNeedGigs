// Tipos de Dados (UserCredentials; support for UC02, outside the Iteration 3 implementation scope): credentials used by authentication.
import { AccountType } from './AuthenticatedUser';

export type UserCredentials = {
  readonly username: string;
  readonly passwordHash: string;
  readonly accountType: AccountType;
};
