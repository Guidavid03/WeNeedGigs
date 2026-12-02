// Acceptance presenter (ApresentadorAceitacao). Iteration 3, 4.1 and 6.2: handles UC11 (Aceitar candidatura) on the web.
import { Request, Response } from 'express';
import { ReceivedApplicationData } from '../domain/dtos/ReceivedApplicationData';
import { ApplicationService } from '../domain/services/ApplicationService';
import { ConsultationService } from '../domain/services/ConsultationService';

export class AcceptancePresenter {
  constructor(
    private readonly applicationService: ApplicationService,
    private readonly consultationService: ConsultationService,
  ) {}

  /** Start (iniciar). GET /applications/:id/acceptance: renders the confirmation page. */
  start(request: Request, response: Response): void {
    const application = this.findApplication(request, request.session.username!);
    if (application === null) {
      response.status(404).send('Candidatura não encontrada.');
      return;
    }
    response.render('acceptance', { application, message: null, kind: 'error' });
  }

  /** Confirm (confirmar). POST /applications/:id/acceptance: success is Post/Redirect/Get; error shows the page again with the message. */
  confirm(request: Request, response: Response): void {
    const application = this.findApplication(request, request.session.username!);
    if (application === null) {
      response.status(404).send('Candidatura não encontrada.');
      return;
    }

    // requireAccountType guarantees an authenticated session at this point.
    const username = request.session.username!;
    if (this.applicationService.accept(username, application.id)) {
      request.session.flash = 'Candidatura aceite com sucesso.';
      response.redirect('/');
      return;
    }
    response.status(400).render('acceptance', {
      application,
      message: 'Não foi possível aceitar a candidatura. Já não está pendente, o anúncio já tem acordo ou o prazo limite foi atingido.',
      kind: 'error',
    });
  }

  private findApplication(request: Request, venueUsername: string): ReceivedApplicationData | null {
    const id = Number(request.params.id);
    return Number.isInteger(id)
      ? this.consultationService.getReceivedApplicationData(id, venueUsername)
      : null;
  }
}
