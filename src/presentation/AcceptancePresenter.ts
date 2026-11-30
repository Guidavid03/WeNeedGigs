// Apresentador de aceitação (ApresentadorAceitacao). Iteração 3, 4.1 e 6.2: trata o UC11 (Aceitar candidatura) na web.
import { Request, Response } from 'express';
import { ApplicationService } from '../domain/services/ApplicationService';
import { ConsultationService } from '../domain/services/ConsultationService';

export class AcceptancePresenter {
  constructor(
    private readonly applicationService: ApplicationService,
    private readonly consultationService: ConsultationService,
  ) {}

  /**
   * Iniciar (iniciar). Pedido GET /applications/:id/acceptance.
   * Obtém ReceivedApplicationData e gera a página de confirmação (acceptance.ejs).
   */
  start(request: Request, response: Response): void {
    throw new Error('Not implemented');
  }

  /**
   * Confirmar (confirmar). Pedido POST /applications/:id/acceptance.
   * Chama applicationService.accept(username da sessão, id da candidatura). Sucesso: Post/Redirect/Get
   * com mensagem na sessão; erro: página com a mensagem de erro (result.ejs).
   */
  confirm(request: Request, response: Response): void {
    throw new Error('Not implemented');
  }
}