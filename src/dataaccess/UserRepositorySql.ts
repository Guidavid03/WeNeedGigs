// SQL user repository (no equivalent in Iteration 3; support for UC02, out of scope). Implements UserRepository on SQLite.
import Database from 'better-sqlite3';
import { AccountType } from '../domain/dtos/AuthenticatedUser';
import { UserCredentials } from '../domain/dtos/UserCredentials';
import { UserRepository } from './UserRepository';

export class UserRepositorySql implements UserRepository {
  constructor(private readonly db: Database.Database) {}

  get(username: string): UserCredentials | null {
    const row = this.db
      .prepare('SELECT username, password_hash, account_type FROM user WHERE username = ?')
      .get(username) as { username: string; password_hash: string; account_type: string } | undefined;
    if (row === undefined) return null;
    return {
      username: row.username,
      passwordHash: row.password_hash,
      accountType: row.account_type as AccountType,
    };
  }
}