// Transação SQLite (TransacaoSQLite). Iteração 3, 6.3: realiza Transaction com as transações do better-sqlite3.
import Database from 'better-sqlite3';
import { Transaction } from './Transaction';

export class TransactionSqlite implements Transaction {
  constructor(private readonly db: Database.Database) {}

  /**
   * Executa a operação dentro de uma transação do better-sqlite3 (db.transaction).
   * Se a operação lançar um erro, as alterações são revertidas e o erro é propagado.
   */
  execute<T>(operation: () => T): T {
    throw new Error('Not implemented');
  }
}