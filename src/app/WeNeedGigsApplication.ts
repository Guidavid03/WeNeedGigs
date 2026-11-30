// Aplicação WeNeedGigs. Iteração 3, 6.4: contém o main que inicia o servidor web.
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
  }
}

WeNeedGigsApplication.main();