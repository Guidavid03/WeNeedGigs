// Tests for UC09 (TesteApresentarCandidatura). Iteration 3, 6.6: one test per scenario, at domain level.
import { beforeEach, describe, expect, it } from 'vitest';
import { ApplicationState } from '../src/domain/entities/ApplicationState';
import { ListingState } from '../src/domain/entities/ListingState';
import { NotificationType } from '../src/domain/entities/NotificationType';
import { LISTING_ID, Scenario, VENUE } from './simulators/Scenario';

describe('UC09 - Apply for listing', () => {
  let s: Scenario;
  const noCounterOffer = { listingId: LISTING_ID, counterOffer: null };

  beforeEach(() => {
    s = new Scenario();
  });

  it('registers an application successfully: PENDING application and venue notified', () => {
    s.createListing();

    expect(s.service.register('artist1', noCounterOffer)).toBe(true);

    const applications = s.applicationRepository.all();
    expect(applications).toHaveLength(1);
    expect(applications[0].getState()).toBe(ApplicationState.PENDING);
    expect(applications[0].getArtistUsername()).toBe('artist1');
    expect(applications[0].getCounterOffer()).toBeNull();
    const notifications = s.notificationRepository.notifications();
    expect(notifications).toHaveLength(1);
    expect(notifications[0].getType()).toBe(NotificationType.APPLICATION_RECEIVED);
    expect(notifications[0].getRecipient()).toBe(VENUE);
  });

  it('registers an application with a counter offer', () => {
    s.createListing({ allowsCounterOffer: true });

    expect(s.service.register('artist1', { listingId: LISTING_ID, counterOffer: 150 })).toBe(true);
    expect(s.applicationRepository.all()[0].getCounterOffer()).toBe(150);
  });

  it('fails when the listing is closed', () => {
    s.createListing({ state: ListingState.CLOSED });

    expect(s.service.register('artist1', noCounterOffer)).toBe(false);
    expect(s.applicationRepository.all()).toHaveLength(0);
    expect(s.notificationRepository.notifications()).toHaveLength(0);
  });

  it('fails when the deadline is reached', () => {
    const listing = s.createListing();
    s.clock.set(listing.deadline());

    expect(s.service.register('artist1', noCounterOffer)).toBe(false);
    expect(s.applicationRepository.all()).toHaveLength(0);
  });

  it('fails when the counter offer is not allowed', () => {
    s.createListing({ allowsCounterOffer: false });

    expect(s.service.register('artist1', { listingId: LISTING_ID, counterOffer: 150 })).toBe(false);
    expect(s.applicationRepository.all()).toHaveLength(0);
    expect(s.notificationRepository.notifications()).toHaveLength(0);
  });

  it('fails when the artist already has an active application', () => {
    s.createListing();

    expect(s.service.register('artist1', noCounterOffer)).toBe(true);
    expect(s.service.register('artist1', noCounterOffer)).toBe(false);
    expect(s.applicationRepository.all()).toHaveLength(1);
    expect(s.notificationRepository.notifications()).toHaveLength(1);
  });

  it('fails when the listing does not exist', () => {
    expect(s.service.register('artist1', { listingId: 99, counterOffer: null })).toBe(false);
    expect(s.applicationRepository.all()).toHaveLength(0);
  });
});