// Tests for UC11 (TesteAceitarCandidatura). Iteration 3, 6.6: one test per scenario, at domain level.
import { beforeEach, describe, expect, it } from 'vitest';
import { AgreementState } from '../src/domain/entities/AgreementState';
import { Application } from '../src/domain/entities/Application';
import { ApplicationState } from '../src/domain/entities/ApplicationState';
import { Listing } from '../src/domain/entities/Listing';
import { ListingState } from '../src/domain/entities/ListingState';
import { NotificationType } from '../src/domain/entities/NotificationType';
import { Scenario, VENUE } from './simulators/Scenario';

describe('UC11 - Accept application', () => {
  let s: Scenario;
  let listing: Listing;
  let idA: number;
  let idB: number;

  /** One listing with two pending applications (Figure 25, steps 7 to 9). */
  beforeEach(() => {
    s = new Scenario();
    listing = s.createListing();
    idA = s.applicationRepository.insert(
      new Application(ApplicationState.PENDING, listing, 'artistA', null),
    );
    idB = s.applicationRepository.insert(
      new Application(ApplicationState.PENDING, listing, 'artistB', null),
    );
  });

  it('accepts successfully: application ACCEPTED, listing AGREED, active agreement created', () => {
    expect(s.service.accept(VENUE, idA)).toBe(true);

    expect(s.applicationRepository.get(idA)!.getState()).toBe(ApplicationState.ACCEPTED);
    expect(listing.getState()).toBe(ListingState.AGREED);
    const agreements = s.agreementRepository.agreements();
    expect(agreements).toHaveLength(1);
    expect(agreements[0].getState()).toBe(AgreementState.ACTIVE);
    expect(agreements[0].getApplication().getId()).toBe(idA);
  });

  it('suspends the other pending applications', () => {
    s.service.accept(VENUE, idA);

    expect(s.applicationRepository.get(idB)!.getState()).toBe(ApplicationState.SUSPENDED);
  });

  it('notifies the selected artist and the suspended artists', () => {
    s.service.accept(VENUE, idA);

    const summary = s.notificationRepository
      .notifications()
      .map((n) => [n.getType(), n.getRecipient()]);
    expect(summary).toEqual([
      [NotificationType.APPLICATION_ACCEPTED, 'artistA'],
      [NotificationType.APPLICATIONS_SUSPENDED, 'artistB'],
    ]);
  });

  it('fails when the deadline is reached and changes nothing', () => {
    s.clock.set(listing.deadline());

    expect(s.service.accept(VENUE, idA)).toBe(false);
    expect(s.applicationRepository.get(idA)!.getState()).toBe(ApplicationState.PENDING);
    expect(s.applicationRepository.get(idB)!.getState()).toBe(ApplicationState.PENDING);
    expect(listing.getState()).toBe(ListingState.OPEN);
    expect(s.agreementRepository.agreements()).toHaveLength(0);
  });

  it('fails when the listing is already agreed', () => {
    expect(s.service.accept(VENUE, idA)).toBe(true);

    expect(s.service.accept(VENUE, idB)).toBe(false);
    expect(s.applicationRepository.get(idB)!.getState()).toBe(ApplicationState.SUSPENDED);
    expect(s.agreementRepository.agreements()).toHaveLength(1);
  });

  it('fails when the venue is not responsible for the listing (RNF02)', () => {
    expect(s.service.accept('otherVenue', idA)).toBe(false);
    expect(s.applicationRepository.get(idA)!.getState()).toBe(ApplicationState.PENDING);
    expect(s.agreementRepository.agreements()).toHaveLength(0);
  });

  it('fails when the application does not exist', () => {
    expect(s.service.accept(VENUE, 999)).toBe(false);
  });
});