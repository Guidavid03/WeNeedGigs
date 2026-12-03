// TesteApresentarCandidatura (ApplyForListing.test.ts). Iteration 3, 6.6: one domain-level test per scenario.
import { beforeEach, describe, expect, it } from 'vitest';
import { ApplicationState } from '../src/domain/entities/ApplicationState';
import { ListingState } from '../src/domain/entities/ListingState';
import { LISTING_ID, Scenario } from './simulators/Scenario';

describe('UC09 - Apply for listing', () => {
  let s: Scenario;
  const applicationData = { listingId: LISTING_ID };

  beforeEach(() => {
    s = new Scenario();
  });

  it('registers an application successfully as PENDING', () => {
    s.createListing();

    expect(s.service.register('artist1', applicationData)).toBe(true);

    const applications = s.applicationRepository.all();
    expect(applications).toHaveLength(1);
    expect(applications[0].getState()).toBe(ApplicationState.PENDING);
    expect(applications[0].getArtistUsername()).toBe('artist1');
  });

  it('fails when the listing is closed', () => {
    s.createListing({ state: ListingState.CLOSED });

    expect(s.service.register('artist1', applicationData)).toBe(false);
    expect(s.applicationRepository.all()).toHaveLength(0);
  });

  it('fails when the deadline is reached', () => {
    const listing = s.createListing();
    s.clock.set(listing.deadline());

    expect(s.service.register('artist1', applicationData)).toBe(false);
    expect(s.applicationRepository.all()).toHaveLength(0);
  });

  it('fails when the artist already has an active application', () => {
    s.createListing();

    expect(s.service.register('artist1', applicationData)).toBe(true);
    expect(s.service.register('artist1', applicationData)).toBe(false);
    expect(s.applicationRepository.all()).toHaveLength(1);
  });

  it('fails when the listing does not exist', () => {
    expect(s.service.register('artist1', { listingId: 99 })).toBe(false);
    expect(s.applicationRepository.all()).toHaveLength(0);
  });
});
