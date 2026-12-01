// Authenticated user (no equivalent in Iteration 3; support for UC02, out of scope). Who is signed in and with which account type.
export type AccountType = 'VENUE' | 'ARTIST';

export type AuthenticatedUser = {
  readonly username: string;
  readonly accountType: AccountType;
};