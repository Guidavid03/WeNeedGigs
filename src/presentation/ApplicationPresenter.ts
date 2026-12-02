// Application presenter (ApresentadorCandidatura). Iteration 3, 4.1 and 6.2: handles UC09 (Apresentar candidatura) on the web.
import { Request, Response } from 'express';
import { ListingData } from '../domain/dtos/ListingData';
import { ApplicationService } from '../domain/services/ApplicationService';
import { ConsultationService } from '../domain/services/ConsultationService';

export class ApplicationPresenter {
  // A single instance shared by all users; it keeps no state between requests (6.2).
  constructor(
    private readonly applicationService: ApplicationService,
    private readonly consultationService: ConsultationService,
  ) {}

  /** Start (iniciar). GET /listings/:id/application: renders the application form. */
  start(request: Request, response: Response): void {
    const listing = this.findListing(request);
    if (listing === null) {
      response.status(404).send('Anúncio não encontrado.');
      return;
    }
    response.render('application', this.viewData(request, listing, null));
  }

  /**
   * Confirm (confirmar). POST /listings/:id/application: validates the body, builds ApplicationData
   * and calls the service. Success: Post/Redirect/Get; error: the form again with the message.
   */
  confirm(request: Request, response: Response): void {
    const listing = this.findListing(request);
    if (listing === null) {
      response.status(404).send('Anúncio não encontrado.');
      return;
    }

    const counterOffer = ApplicationPresenter.parseCounterOffer(request.body?.counterOffer);
    if (counterOffer === 'invalid') {
      response
        .status(400)
        .render('application', this.viewData(request, listing, 'O valor da contraproposta é inválido.'));
      return;
    }

    // requireAccountType guarantees an authenticated session at this point.
    const username = request.session.username!;
    const succeeded = this.applicationService.register(username, { listingId: listing.id, counterOffer });
    if (succeeded) {
      request.session.flash = 'Candidatura apresentada com sucesso.';
      response.redirect('/');
      return;
    }
    response.status(400).render('application', this.viewData(
      request,
      listing,
      'Não foi possível apresentar a candidatura. Verifique se o anúncio ainda aceita candidaturas.',
    ));
  }

  private findListing(request: Request): ListingData | null {
    const id = Number(request.params.id);
    return Number.isInteger(id) ? this.consultationService.getListingData(id) : null;
  }

  private viewData(request: Request, listing: ListingData, message: string | null) {
    const canApply = this.consultationService.listOpenListings().some((openListing) => openListing.id === listing.id);
    return {
      username: request.session.username!,
      listing,
      canApply,
      message,
      kind: 'error',
    };
  }

  /** Empty means no counter offer; otherwise it must be a positive number. */
  private static parseCounterOffer(raw: unknown): number | null | 'invalid' {
    if (raw === undefined || String(raw).trim() === '') return null;
    const value = Number(raw);
    return Number.isFinite(value) && value > 0 ? value : 'invalid';
  }
}
