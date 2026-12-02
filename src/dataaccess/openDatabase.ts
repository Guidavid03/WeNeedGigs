// Database opening (ContextoDados, Iteration 3, 6.3): opens the SQLite file and applies schema.sql. Helper not in the architecture.
import fs from 'fs';
import path from 'path';
import Database from 'better-sqlite3';

/** Pass ':memory:' for a throwaway database (used by the integration tests). */
export function openDatabase(file: string): Database.Database {
  const db = new Database(file);
  db.pragma('foreign_keys = ON');
  db.exec(fs.readFileSync(path.join(__dirname, 'schema.sql'), 'utf8'));
  migrateListingColumns(db);
  return db;
}

/** Adds the Iteration 3 announcement attributes to existing local databases. */
function migrateListingColumns(db: Database.Database): void {
  const columns = db.prepare('PRAGMA table_info(listing)').all() as Array<{ name: string }>;
  const existing = new Set(columns.map((column) => column.name));
  const additions: Record<string, string> = {
    description: "TEXT NOT NULL DEFAULT ''",
    location: "TEXT NOT NULL DEFAULT ''",
    ends_at: "TEXT NOT NULL DEFAULT ''",
    number_elements: 'INTEGER',
    material: 'TEXT',
  };

  for (const [column, definition] of Object.entries(additions)) {
    if (!existing.has(column)) {
      db.exec(`ALTER TABLE listing ADD COLUMN ${column} ${definition}`);
    }
  }
}
