// ApresentadorAceitacao (AcceptancePresenter). Iteration 3, UC11: handles the Venue's application review and acceptance.
import { Request, Response } from 'express';
import { ApplicationDetailsData } from '../domain/dtos/ApplicationDetailsData';
import { ApplicationService } from '../domain/services/ApplicationService';
import { ConsultationService } from '../domain/services/ConsultationService';
import { slugify } from './slugify';

export class AcceptancePresenter {
  constructor(
    private readonly applicationService: ApplicationService,
    private readonly consultationService: ConsultationService,
  ) {}

  confirm(request: Request, response: Response): void {
    const details = this.findDetails(request, response);
    if (details === null) return;

    const venueUsername = request.session.username!;
    const accepted = this.applicationService.accept(venueUsername, details.application.id);
    const result = accepted ? 'success' : 'error';
    response.redirect(`/venues/${slugify(details.listing.venueName)}/listings/${details.listing.id}/applications?acceptance=${result}`);
  }

  private findDetails(request: Request, response: Response): ApplicationDetailsData | null {
    const applicationId = Number(request.params.id);
    const venueUsername = request.session.username!;
    const details = Number.isInteger(applicationId)
      ? this.consultationService.getApplicationDetails(applicationId, venueUsername)
      : null;
    if (details === null) response.status(404).send('Candidatura não encontrada.');
    return details;
  }
}
