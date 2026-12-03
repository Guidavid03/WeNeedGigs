// Tipos de Dados (AuthenticatedUser; support for UC02, outside the Iteration 3 implementation scope): identifies the signed-in user and account type.
export type AccountType = 'VENUE' | 'ARTIST';

export type AuthenticatedUser = {
  readonly username: string;
  readonly accountType: AccountType;
};
