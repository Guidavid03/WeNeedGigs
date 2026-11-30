// WeNeedGigs Application (AplicacaoWeNeedGigs). Iteration 3, 6.4: contains the main entry point that starts the web server.
import path from 'path';
import express from 'express';

export class WeNeedGigsApplication {
  static main(): void {
    const server = express();
    server.set('view engine', 'ejs');
    server.set('views', path.join(__dirname, '..', 'presentation', 'views'));

    server.get('/', (_request, response) => {
      response.render('home', { title: 'WeNeedGigs' });
    });

    server.listen(3000, () => console.log('http://localhost:3000'));

    // TODO (step 4): open the database (apply schema.sql), instantiate AppConfiguration, and call
    // createRepositories, createServices, createPresenters, and registerRoutes before listen.
  }
}

WeNeedGigsApplication.main();