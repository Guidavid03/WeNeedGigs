// Database opening (ContextoDados, Iteration 3, 6.3): opens the SQLite file and applies schema.sql. Helper not in the architecture.
import fs from 'fs';
import path from 'path';
import Database from 'better-sqlite3';

/** Pass ':memory:' for a throwaway database (used by the integration tests). */
export function openDatabase(file: string): Database.Database {
  const db = new Database(file);
  db.pragma('foreign_keys = ON');
  db.exec(fs.readFileSync(path.join(__dirname, 'schema.sql'), 'utf8'));
  return db;
}