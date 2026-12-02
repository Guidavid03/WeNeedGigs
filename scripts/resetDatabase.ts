import { openDatabase } from '../src/dataaccess/openDatabase';
import { resetDatabase } from '../src/app/seedDatabase';

const databaseFile = process.env.DATABASE_FILE ?? 'weneedgigs.db';
const db = openDatabase(databaseFile);

try {
  resetDatabase(db);
  console.log(`Database reset with demonstration data: ${databaseFile}`);
  console.log('Created 6 accounts: 2 venues and 4 artists.');
  console.log('Created 6 listings: 3 open for applications, 1 past its application deadline, 1 agreed, and 1 closed.');
  console.log('Created 7 applications: 5 pending, 1 accepted, and 1 suspended.');
  console.log('Also created 1 active agreement and 2 notifications for the accepted and suspended applications.');
  console.log('Demo password for all accounts: password');
} finally {
  db.close();
}
