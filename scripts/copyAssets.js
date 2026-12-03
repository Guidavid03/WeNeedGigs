// No direct equivalent in Iteration 3: copies non-TypeScript assets next to the compiled application.
const fs = require('fs');

fs.cpSync(
  'src/presentation/views',
  'dist/presentation/views',
  { recursive: true }
);

fs.cpSync(
  'src/presentation/public',
  'dist/presentation/public',
  { recursive: true }
);

fs.copyFileSync(
  'src/dataaccess/schema.sql',
  'dist/dataaccess/schema.sql'
);
