// Apresentação (HomePresenter; no direct equivalent in Iteration 3): prepares each account's dashboard from consultation data.
import { Request, Response } from 'express';
import { ConsultationService } from '../domain/services/ConsultationService';
import { ApplicationState } from '../domain/entities/ApplicationState';
import { ListingState } from '../domain/entities/ListingState';
import { slugify } from './slugify';

export class HomePresenter {
  constructor(private readonly consultationService: ConsultationService) {}

  /** GET /: show the user's home page and display a success message once (Post/Redirect/Get, 6.2). */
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
        displayState: listing.state === ListingState.OPEN && !listing.acceptingApplications
          ? ListingState.CLOSED
          : listing.state,
        venueSlug: slugify(listing.venueName),
      }))
      : [];
    const venueListingGroups = [
      {
        title: 'Os meus anúncios',
        listings: venueListings
          .filter((listing) => listing.displayState !== ListingState.CLOSED)
          .sort((left, right) => left.startsAt.getTime() - right.startsAt.getTime()),
      },
      {
        title: 'Anúncios encerrados',
        listings: venueListings
          .filter((listing) => listing.displayState === ListingState.CLOSED)
          .sort((left, right) => right.startsAt.getTime() - left.startsAt.getTime()),
      },
    ];

    response.render('home', {
      username,
      accountType,
      flash,
      artistApplications,
      activeApplicationCount: artistApplications.filter((a) => a.state === ApplicationState.PENDING).length,
      acceptedApplicationCount: artistApplications.filter((a) => a.state === ApplicationState.ACCEPTED).length,
      venueListings,
      venueListingGroups,
      activeListingCount: venueListings.filter((listing) => listing.acceptingApplications).length,
      activeAgreementCount: accountType === 'VENUE'
        ? this.consultationService.countActiveAgreements(username)
        : 0,
    });
  }
}
