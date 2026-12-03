// Acesso a dados (UserRepository; support for UC02, outside the Iteration 3 implementation scope): reads account credentials.
import { UserCredentials } from '../domain/dtos/UserCredentials';

export interface UserRepository {
  get(username: string): UserCredentials | null;
}
