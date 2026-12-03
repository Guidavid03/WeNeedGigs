// Serviços (AuthenticationService; support for UC02, outside the Iteration 3 implementation scope): checks credentials using bcrypt hashes (RNF01).
import bcrypt from 'bcrypt';
import { UserRepository } from '../../dataaccess/UserRepository';
import { AuthenticatedUser } from '../dtos/AuthenticatedUser';

export class AuthenticationService {
  constructor(private readonly userRepository: UserRepository) {}

  /** Returns the authenticated user, or null if the username or password is wrong. */
  authenticate(username: string, password: string): AuthenticatedUser | null {
    const credentials = this.userRepository.get(username);
    if (credentials === null) return null;
    if (!bcrypt.compareSync(password, credentials.passwordHash)) return null;
    return { username: credentials.username, accountType: credentials.accountType };
  }
}
