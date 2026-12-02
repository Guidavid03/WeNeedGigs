// WeNeedGigs application (AplicacaoWeNeedGigs). Iteration 3, 6.4: entry point (main) that starts the web server.
import path from 'path';
import express from 'express';
import { openDatabase } from '../dataaccess/openDatabase';
import { AppConfiguration } from './AppConfiguration';
import { seedDatabase } from './seedDatabase';

export class WeNeedGigsApplication {
  static main(): void {
    const db = openDatabase(process.env.DATABASE_FILE ?? 'weneedgigs.db');
    seedDatabase(db);

    const server = express();
    server.set('view engine', 'ejs');
    server.set('views', path.join(__dirname, '..', 'presentation', 'views'));

    server.use(
      express.static(path.join(__dirname, '..', 'presentation', 'public')),
    );

    const configuration = new AppConfiguration(db);
    configuration.createRepositories();
    configuration.createServices();
    configuration.createPresenters();
    configuration.registerRoutes(server);

    const port = Number(process.env.PORT ?? 3000);
    server.listen(port, () => console.log(`http://localhost:${port}`));
  }
}

WeNeedGigsApplication.main();