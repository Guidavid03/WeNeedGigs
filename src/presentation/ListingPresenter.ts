import { Request, Response } from 'express';
import { ConsultationService } from '../domain/services/ConsultationService';

/** Read-side presenter for the shared listing search and Venue application list. */
export class ListingPresenter {
  constructor(private readonly consultationService: ConsultationService) {}

  showSearch(request: Request, response: Response): void {
    const { username, accountType } = request.session;
    if (username === undefined || accountType === undefined) {
      response.redirect('/login');
      return;
    }

    response.render('listings', {
      username,
      accountType,
      listings: this.consultationService.listOpenListings(),
    });
  }

  showVenueApplications(request: Request, response: Response): void {
    const venueUsername = request.session.username!;
    const listingId = Number(request.params.id);
    const listing = Number.isInteger(listingId)
      ? this.consultationService.getVenueListingData(listingId, venueUsername)
      : null;

    if (listing === null) {
      response.status(404).send('Anúncio não encontrado.');
      return;
    }

    response.render('listingApplications', {
      venueUsername,
      listing,
      applications: this.consultationService.listApplicationsForListing(listingId, venueUsername),
    });
  }
}
