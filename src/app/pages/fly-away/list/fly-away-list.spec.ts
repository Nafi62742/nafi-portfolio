import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { FlyAwayItem } from '@models/fly-away.models';
import { FlyAwayListComponent } from '@pages/fly-away/list/fly-away-list';
import { FLY_AWAY_BUILT_IN, FLY_AWAY_STORAGE_KEY } from '@services/fly-away.service';

describe('FlyAwayListComponent', () => {
  beforeEach(() => {
    vi.useFakeTimers({ toFake: ['Date'], now: new Date(2026, 11, 21, 12) });
    localStorage.clear();
    // jsdom has no layout, so it cannot scroll.
    vi.spyOn(window, 'scrollTo').mockImplementation(() => undefined);
  });

  afterEach(() => {
    vi.restoreAllMocks();
    vi.useRealTimers();
    localStorage.clear();
  });

  it('says how many days are left, in a colour that fits', async () => {
    const entries: Array<Partial<FlyAwayItem>> = [
      { name: 'Today', deadline: '2026-12-21' },
      { name: 'Tomorrow', deadline: '2026-12-22' },
      { name: 'Week', deadline: '2026-12-28' },
      { name: 'Eight days', deadline: '2026-12-29' },
      { name: 'Thirty days', deadline: '2027-01-20' },
      { name: 'Later', deadline: '2027-01-21' },
      { name: 'No date' },
      { name: 'Over', deadline: '2026-12-20' },
      { name: 'Sent', deadline: '2026-12-24', status: 'submitted' }
    ];
    localStorage.setItem(FLY_AWAY_STORAGE_KEY, JSON.stringify(
      entries.map((entry: Partial<FlyAwayItem>) => ({ id: entry.name, kind: 'application', ...entry }))));
    TestBed.configureTestingModule({ providers: [provideRouter([]), { provide: FLY_AWAY_BUILT_IN, useValue: [] }] });
    const fixture: ComponentFixture<FlyAwayListComponent> = TestBed.createComponent(FlyAwayListComponent);
    await fixture.whenStable();

    const page: HTMLElement = fixture.nativeElement;
    const texts: Array<string> = [...page.querySelectorAll('.fly-row .fly-due')]
      .map((label: Element) => `${label.textContent}: ${[...label.classList].find((name: string) => name !== 'fly-due')}`);
    expect(texts).toEqual([
      'Due today: fly-urgent',
      '1 day left: fly-urgent',
      '7 days left: fly-urgent',
      '8 days left: fly-soon',
      '30 days left: fly-soon',
      '31 days left: fly-later',
      'No deadline: fly-none',
      'Passed: fly-none',
      '3 days left: fly-none'
    ]);
  });
});
