// Copies the non-TypeScript assets (views and SQL schema) next to the compiled code in dist.
const fs = require('fs');

fs.cpSync('src/presentation/views', 'dist/presentation/views', { recursive: true });
fs.copyFileSync('src/dataaccess/schema.sql', 'dist/dataaccess/schema.sql');