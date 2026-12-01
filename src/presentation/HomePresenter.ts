// Home presenter (no equivalent in Iteration 3; stands in for UC08 and UC10). Lists open listings (Artist) or pending applications (Venue).
import { Request, Response } from 'express';
import { ConsultationService } from '../domain/services/ConsultationService';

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

    response.render('home', {
      username,
      accountType,
      flash,
      listings: accountType === 'ARTIST' ? this.consultationService.listOpenListings() : [],
      applications:
        accountType === 'VENUE' ? this.consultationService.listPendingApplications(username) : [],
    });
  }
}