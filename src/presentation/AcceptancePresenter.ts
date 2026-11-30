// Acceptance presenter (ApresentadorAceitacao). Iteration 3, 4.1 and 6.2: handles UC11 (Accept application) on the web.
import { Request, Response } from 'express';
import { ApplicationService } from '../domain/services/ApplicationService';
import { ConsultationService } from '../domain/services/ConsultationService';

export class AcceptancePresenter {
  constructor(
    private readonly applicationService: ApplicationService,
    private readonly consultationService: ConsultationService,
  ) {}

  /**
  - Start (iniciar). GET /applications/:id/acceptance request.
  - Retrieves ReceivedApplicationData and renders the confirmation page (acceptance.ejs).
   */
  start(request: Request, response: Response): void {
    throw new Error('Not implemented');
  }

  /**
  - Confirm (confirmar). POST /applications/:id/acceptance request.
  - Calls applicationService.accept(session username, application id). Success: Post/Redirect/Get
  - with flash message in session; error: page with the error message (result.ejs).
   */
  confirm(request: Request, response: Response): void {
    throw new Error('Not implemented');
  }
}