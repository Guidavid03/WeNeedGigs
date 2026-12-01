// User credentials (no equivalent in Iteration 3; support for UC02, out of scope). What the repository returns to authenticate.
import { AccountType } from './AuthenticatedUser';

export type UserCredentials = {
  readonly username: string;
  readonly passwordHash: string;
  readonly accountType: AccountType;
};