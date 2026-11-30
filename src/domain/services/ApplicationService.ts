// Serviço de candidaturas (ServicoCandidatura). Iteração 3, 4.2 e 6.5: coordena os UC09 e UC11 numa transação (RNF08).
import { AgreementRepository } from '../../dataaccess/AgreementRepository';
import { ApplicationRepository } from '../../dataaccess/ApplicationRepository';
import { ListingRepository } from '../../dataaccess/ListingRepository';
import { Transaction } from '../../dataaccess/Transaction';
import { ApplicationData } from '../dtos/ApplicationData';
import { Clock } from './Clock';
import { NotificationService } from './NotificationService';

export class ApplicationService {
  constructor(
    private readonly listingRepository: ListingRepository,
    private readonly applicationRepository: ApplicationRepository,
    private readonly agreementRepository: AgreementRepository,
    private readonly notificationService: NotificationService,
    private readonly clock: Clock,
    private readonly transaction: Transaction,
  ) {}

  /**
   * UC09 - Apresentar candidatura (registar, Figura 6). Devolve true (sucesso) ou false (erro).
   * Dentro da transação:
   *  1. obter o anúncio; se não existir, erro;
   *  2. perguntar ao anúncio se aceita a candidatura (listing.acceptsApplication);
   *  3. perguntar ao repositório se o Artista já tem candidatura ativa (hasActive);
   *  4. criar a Application PENDING, inseri-la e notificar o Espaço (APPLICATION_RECEIVED).
   * As verificações precedem qualquer alteração; se alguma falhar, nada é registado.
   */
  register(username: string, data: ApplicationData): boolean {
    throw new Error('Not implemented');
  }

  /**
   * UC11 - Aceitar candidatura (aceitar, Figura 10). Devolve true (sucesso) ou false (erro).
   * Dentro da transação:
   *  1. obter a candidatura e verificar que venueUsername é o Espaço do anúncio (RNF02);
   *  2. verificar application.canBeAccepted(now);
   *  3. alterar estados: accept(), criar Agreement, listing.agree(), suspend() de cada outra pendente;
   *  4. registar: agreementRepository.insert, listingRepository.update, applicationRepository.update;
   *  5. notificar: APPLICATION_ACCEPTED ao Artista selecionado e APPLICATIONS_SUSPENDED a cada suspenso.
   * As notificações só são enviadas depois de as alterações estarem registadas.
   */
  accept(venueUsername: string, applicationId: number): boolean {
    throw new Error('Not implemented');
  }
}