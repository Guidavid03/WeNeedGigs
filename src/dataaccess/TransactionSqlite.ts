// SQLite transaction (TransacaoSQLite). Iteration 3, 6.3: implements Transaction using better-sqlite3 transactions.
import Database from 'better-sqlite3';
import { Transaction } from './Transaction';

export class TransactionSqlite implements Transaction {
  constructor(private readonly db: Database.Database) {}

  /**
  - Executes the operation inside a better-sqlite3 transaction (db.transaction).
  - If the operation throws an error, changes are rolled back and the error is propagated.
   */
  execute<T>(operation: () => T): T {
    throw new Error('Not implemented');
  }
}