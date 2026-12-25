import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';

import { FlyAwayItem } from '@models/fly-away.models';
import { FLY_AWAY_ROUTES } from '@pages/fly-away/fly-away.routes';
import { FLY_AWAY_BUILT_IN, FLY_AWAY_STORAGE_KEY, FlyAwayService } from '@services/fly-away.service';

describe('Fly Away navigation', () => {
  let harness: RouterTestingHarness;
  let page: HTMLElement;

  /**
   * Clicks an element and waits for the page to settle.
   *
   * @param selector - CSS selector of the element
   */
  async function click(selector: string): Promise<void> {
    page.querySelector<HTMLElement>(selector)?.click();
    await harness.fixture.whenStable();
  }

  beforeEach(async () => {
    localStorage.clear();
    vi.spyOn(window, 'scrollTo').mockImplementation(() => undefined);
    const entry: Partial<FlyAwayItem> = {
      id: 'mine', kind: 'scholarship', name: 'My award', notes: 'Ask first', checklist: [{ label: 'Essay', done: false }]
    };
    localStorage.setItem(FLY_AWAY_STORAGE_KEY, JSON.stringify([entry]));
    TestBed.configureTestingModule({
      providers: [
        provideRouter([{ path: 'fly-away', children: FLY_AWAY_ROUTES }]),
        { provide: FLY_AWAY_BUILT_IN, useValue: [] }
      ]
    });
    harness = await RouterTestingHarness.create('/fly-away?tab=scholarship');
    await harness.fixture.whenStable();
    page = harness.fixture.nativeElement;
  });

  afterEach(() => {
    vi.restoreAllMocks();
    localStorage.clear();
  });

  it('opens the details from the row and returns to the same tab', async () => {
    await click('.fly-row-main');
    expect(TestBed.inject(Router).url).toBe('/fly-away/mine');
    expect(page.textContent).toContain('Ask first');

    await click('.fly-back');
    expect(TestBed.inject(Router).url).toBe('/fly-away?tab=scholarship');
    expect(page.querySelector('.fly-name')?.textContent).toBe('My award');
  });

  it('edits from the row without leaving the list', async () => {
    await click('.fly-row > button');
    expect(page.querySelector('form')).not.toBeNull();
    await click('.fly-actions button[type="button"]');
    expect(page.querySelector('.fly-name')?.textContent).toBe('My award');
  });

  it('returns to the details after an edit that started there', async () => {
    await click('.fly-row-main');
    await click('.fly-info-actions a');
    await click('.fly-actions button[type="submit"]');
    expect(TestBed.inject(Router).url).toBe('/fly-away/mine');
    expect(page.querySelector('.fly-info-title')?.textContent).toBe('My award');
  });

  it('shows the list after deleting an entry opened from its details', async () => {
    await click('.fly-row-main');
    await click('.fly-info-actions a');
    await click('.fly-actions .fly-end');
    await click('.fly-actions .fly-danger');
    expect(TestBed.inject(Router).url).toBe('/fly-away?tab=scholarship');
    expect(page.querySelector('.fly-empty')).not.toBeNull();
  });

  it('saves a checklist tick made on the details page', async () => {
    await click('.fly-row-main');
    await click('.fly-tick input');
    expect(TestBed.inject(FlyAwayService).items()[0].checklist[0].done).toBe(true);
  });
});
