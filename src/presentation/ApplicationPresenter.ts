// Application presenter (ApresentadorCandidatura). Iteration 3, 4.1 and 6.2: handles UC09 (Submit application) on the web.
import { Request, Response } from 'express';
import { ApplicationService } from '../domain/services/ApplicationService';
import { ConsultationService } from '../domain/services/ConsultationService';

export class ApplicationPresenter {
  // Single instance shared across users; holds no state between requests (6.2).
  constructor(
    private readonly applicationService: ApplicationService,
    private readonly consultationService: ConsultationService,
  ) {}

  /**
  - Start (iniciar). GET /listings/:id/application request.
  - Retrieves ListingData and renders the form page (application.ejs); non-existent listing -> 404.
   */
  start(request: Request, response: Response): void {
    throw new Error('Not implemented');
  }

  /**
  - Confirm (confirmar). POST /listings/:id/application request.
  - Validates the request body, creates ApplicationData, gets the username from the session, and calls
  - applicationService.register. Success: stores the message in the session and redirects (Post/Redirect/Get).
  - Error: re-renders the form with the message (result.ejs).
   */
  confirm(request: Request, response: Response): void {
    throw new Error('Not implemented');
  }
}