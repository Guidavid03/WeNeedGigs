// SQLite transaction (TransacaoSQLite). Iteration 3, 6.3: implements Transaction with the better-sqlite3 transactions.
import Database from 'better-sqlite3';
import { Transaction } from './Transaction';

export class TransactionSqlite implements Transaction {
  constructor(private readonly db: Database.Database) {}

  /** Runs the operation in one transaction; if it throws, the changes are rolled back and the error propagates. */
  execute<T>(operation: () => T): T {
    return this.db.transaction(operation)();
  }
}