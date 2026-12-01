// User repository (no equivalent in Iteration 3; support for UC02, out of scope). Reads the credentials of an account.
import { UserCredentials } from '../domain/dtos/UserCredentials';

export interface UserRepository {
  get(username: string): UserCredentials | null;
}