import { openDatabase } from '../src/dataaccess/openDatabase';
import { resetDatabase } from '../src/app/seedDatabase';
import { DEADLINE_DAYS } from '../src/domain/entities/Listing';

const databaseFile = process.env.DATABASE_FILE ?? 'weneedgigs.db';
const db = openDatabase(databaseFile);

try {
  resetDatabase(db);
  printResetReport(db, databaseFile);
} finally {
  db.close();
}

function printResetReport(db: ReturnType<typeof openDatabase>, file: string): void {
  const users = db.prepare(
    'SELECT username, name, email, account_type FROM user ORDER BY account_type, username',
  ).all() as Array<{ username: string; name: string; email: string; account_type: string }>;
  const listings = db.prepare(`
    SELECT l.id, l.title, l.description, l.location, l.state, l.payment, l.starts_at, l.ends_at,
           l.allows_counter_offer, l.number_elements, l.material,
           COALESCE(GROUP_CONCAT(DISTINCT g.genre), '') AS genres,
           u.name AS venue_name, l.venue_username
    FROM listing l
    JOIN user u ON u.username = l.venue_username
    LEFT JOIN listing_genre g ON g.listing_id = l.id
    GROUP BY l.id
    ORDER BY l.id`).all() as Array<{
      id: number; title: string; description: string; location: string; state: string;
      payment: number; starts_at: string; ends_at: string; allows_counter_offer: number;
      number_elements: number | null; material: string | null; genres: string;
      venue_name: string; venue_username: string;
    }>;
  const applications = db.prepare(`
    SELECT a.id, a.state, a.counter_offer, u.name AS artist_name, a.artist_username,
           l.title AS listing_title, l.id AS listing_id
    FROM application a
    JOIN user u ON u.username = a.artist_username
    JOIN listing l ON l.id = a.listing_id
    ORDER BY a.id`).all() as Array<{
      id: number; state: string; counter_offer: number | null; artist_name: string;
      artist_username: string; listing_title: string; listing_id: number;
    }>;
  const agreements = db.prepare(`
    SELECT g.id, g.state, g.created_at, a.id AS application_id, a.artist_username, l.title AS listing_title
    FROM agreement g
    JOIN application a ON a.id = g.application_id
    JOIN listing l ON l.id = a.listing_id
    ORDER BY g.id`).all() as Array<{
      id: number; state: string; created_at: string; application_id: number;
      artist_username: string; listing_title: string;
    }>;

  console.log(`\nBase de dados reiniciada: ${file}`);
  console.log(`Contas (${users.length}; palavra-passe comum: password)`);
  for (const user of users) {
    const accountType = user.account_type === 'ARTIST' ? 'Artista' : 'Espaço';
    console.log(`- ${user.username} | ${accountType} | nome: ${user.name} | email: ${user.email}`);
  }

  console.log(`\nAnúncios (${listings.length}; atributos do modelo de domínio)`);
  for (const listing of listings) {
    const startsAt = new Date(listing.starts_at);
    const deadline = new Date(startsAt.getTime() - DEADLINE_DAYS * 24 * 60 * 60 * 1000);
    const counterOffers = listing.allows_counter_offer ? 'permitida' : 'não permitida';
    const numberElements = listing.number_elements === null ? 'não especificado' : String(listing.number_elements);
    const material = listing.material ?? 'não especificado';
    console.log(`- #${listing.id} ${listing.title} | estado: ${listing.state} | descrição: ${listing.description} | localização: ${listing.location} | início: ${startsAt.toLocaleString('pt-PT')} | fim: ${new Date(listing.ends_at).toLocaleString('pt-PT')} | prazo limite: ${deadline.toLocaleString('pt-PT')} | pagamento: ${listing.payment} EUR | contraproposta: ${counterOffers} | géneros: ${listing.genres} | número de elementos: ${numberElements} | material: ${material} | espaço: ${listing.venue_name} (${listing.venue_username})`);
  }

  console.log(`\nCandidaturas (${applications.length}; estado, artista, anúncio, contraproposta)`);
  for (const application of applications) {
    const counterOffer = application.counter_offer === null ? 'nenhuma' : `${application.counter_offer} EUR`;
    console.log(`- #${application.id} ${application.state} | ${application.artist_name} (${application.artist_username}) | #${application.listing_id} ${application.listing_title} | contraproposta ${counterOffer}`);
  }

  console.log(`\nAcordos (${agreements.length}; estado, artista, anúncio, criação)`);
  for (const agreement of agreements) {
    console.log(`- #${agreement.id} ${agreement.state} | application #${agreement.application_id} | ${agreement.artist_username} | ${agreement.listing_title} | ${new Date(agreement.created_at).toLocaleString('pt-PT')}`);
  }
  console.log('\nNotificações: nenhuma incluída nesta carga de demonstração.');
}
