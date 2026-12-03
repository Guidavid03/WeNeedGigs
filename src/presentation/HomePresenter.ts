// Home presenter: prepares each account's dashboard using the consultation service.
import { Request, Response } from 'express';
import { ConsultationService } from '../domain/services/ConsultationService';
import { ApplicationState } from '../domain/entities/ApplicationState';
import { slugify } from './slugify';

export class HomePresenter {
  constructor(private readonly consultationService: ConsultationService) {}

  /** GET /: shows the user's home page; the success message is shown only once (Post/Redirect/Get, 6.2). */
  show(request: Request, response: Response): void {
    const { username, accountType } = request.session;
    if (username === undefined || accountType === undefined) {
      response.redirect('/login');
      return;
    }
    const flash = request.session.flash ?? null;
    delete request.session.flash;
    const artistApplications = accountType === 'ARTIST'
      ? this.consultationService.listArtistApplications(username)
      : [];
    const applicationPriority: Record<ApplicationState, number> = {
      [ApplicationState.ACCEPTED]: 0,
      [ApplicationState.PENDING]: 1,
      [ApplicationState.SUSPENDED]: 2,
      [ApplicationState.CLOSED]: 3,
    };
    artistApplications.sort((left, right) => applicationPriority[left.state] - applicationPriority[right.state]);
    const venueListings = accountType === 'VENUE'
      ? this.consultationService.listVenueListings(username).map((listing) => ({
        ...listing,
        venueSlug: slugify(listing.venueName),
      }))
      : [];

    response.render('home', {
      username,
      accountType,
      flash,
      artistApplications,
      activeApplicationCount: artistApplications.filter((a) => a.state === ApplicationState.PENDING).length,
      acceptedApplicationCount: artistApplications.filter((a) => a.state === ApplicationState.ACCEPTED).length,
      venueListings,
      activeListingCount: venueListings.filter((listing) => listing.acceptingApplications).length,
      activeAgreementCount: accountType === 'VENUE'
        ? this.consultationService.countActiveAgreements(username)
        : 0,
    });
  }
}
