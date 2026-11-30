// Apresentador de candidatura (ApresentadorCandidatura). Iteração 3, 4.1 e 6.2: trata o UC09 (Apresentar candidatura) na web.
import { Request, Response } from 'express';
import { ApplicationService } from '../domain/services/ApplicationService';
import { ConsultationService } from '../domain/services/ConsultationService';

export class ApplicationPresenter {
  // Uma única instância partilhada pelos utilizadores; não guarda estado entre pedidos (6.2).
  constructor(
    private readonly applicationService: ApplicationService,
    private readonly consultationService: ConsultationService,
  ) {}

  /**
   * Iniciar (iniciar). Pedido GET /listings/:id/application.
   * Obtém ListingData e gera a página do formulário (application.ejs); anúncio inexistente -> 404.
   */
  start(request: Request, response: Response): void {
    throw new Error('Not implemented');
  }

  /**
   * Confirmar (confirmar). Pedido POST /listings/:id/application.
   * Valida o corpo do pedido, cria ApplicationData, obtém o username da sessão e chama
   * applicationService.register. Sucesso: guarda a mensagem na sessão e redireciona (Post/Redirect/Get).
   * Erro: volta a gerar o formulário com a mensagem (result.ejs).
   */
  confirm(request: Request, response: Response): void {
    throw new Error('Not implemented');
  }
}