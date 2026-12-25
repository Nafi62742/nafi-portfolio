import { TestBed } from '@angular/core/testing';

import { FLY_AWAY_KINDS, FlyAwayDraft, FlyAwayItem, FlyAwayKind } from '@models/fly-away.models';
import { FLY_AWAY_ENTRIES } from '@pages/fly-away/data/fly-away-entries';
import { FLY_AWAY_BUILT_IN, FLY_AWAY_STORAGE_KEY, FlyAwayService } from '@services/fly-away.service';
import { isIsoDate } from '@utils/date.util';

/**
 * Builds form values with only the given fields filled in.
 *
 * @param values - Fields to set
 * @returns A complete draft
 */
function draft(values: Partial<FlyAwayDraft>): FlyAwayDraft {
  return {
    kind: 'application', name: null, organisation: null, country: null, intake: null, opensOn: null,
    deadline: null, amount: null, link: null, status: 'researching', checklist: [], notes: null, info: [], ...values
  };
}

describe('FlyAwayService', () => {
  const now: Date = new Date(2026, 11, 21, 12);
  let service: FlyAwayService;

  /**
   * Creates a service that starts from what localStorage holds now.
   *
   * @param builtIn - Entries that ship with the site
   * @returns The new service
   */
  function reload(builtIn: ReadonlyArray<FlyAwayItem> = []): FlyAwayService {
    TestBed.resetTestingModule();
    TestBed.configureTestingModule({ providers: [{ provide: FLY_AWAY_BUILT_IN, useValue: builtIn }] });
    return TestBed.inject(FlyAwayService);
  }

  beforeEach(() => {
    localStorage.clear();
    service = reload();
  });

  afterEach(() => {
    vi.restoreAllMocks();
    localStorage.clear();
  });

  it('puts the nearest deadline first and sent or passed entries last', () => {
    service.save(draft({ name: 'Submitted', deadline: '2026-12-22', status: 'submitted' }), null);
    service.save(draft({ name: 'Passed', deadline: '2026-12-20' }), null);
    service.save(draft({ name: 'No deadline' }), null);
    service.save(draft({ name: 'Later', deadline: '2027-06-30' }), null);
    service.save(draft({ name: 'Today', deadline: '2026-12-21' }), null);
    service.save(draft({ name: 'Grant', kind: 'scholarship' }), null);
    service.save(draft({ name: 'Express Entry', kind: 'migration' }), null);

    expect(service.listByKind('application', now).map((item: FlyAwayItem) => item.name))
      .toEqual(['Today', 'Later', 'No deadline', 'Passed', 'Submitted']);
    expect(service.listByKind('scholarship', now)).toHaveLength(1);
    expect(service.listByKind('migration', now)).toHaveLength(1);
  });

  it('cleans the values and keeps them after a reload', () => {
    service.save(draft({
      name: '  MSc  ', country: '   ', link: 'example.com/apply', deadline: '2027-02-30',
      checklist: [{ label: ' CV ', done: true }, { label: ' ', done: false }]
    }), null);

    const saved: FlyAwayItem = reload().items()[0];
    expect(saved.name).toBe('MSc');
    expect(saved.country).toBeNull();
    expect(saved.link).toBe('https://example.com/apply');
    expect(saved.deadline).toBeNull();
    expect(saved.checklist).toEqual([{ label: 'CV', done: true }]);
  });

  it('updates and removes an entry without changing the others', () => {
    service.save(draft({ name: 'A' }), null);
    service.save(draft({ name: 'B' }), null);
    const id: string = service.listByKind('application', now)[0].id;

    service.save(draft({ name: 'A2' }), id);
    expect(service.listByKind('application', now).map((item: FlyAwayItem) => item.name)).toEqual(['A2', 'B']);

    service.remove(id);
    expect(service.items().map((item: FlyAwayItem) => item.name)).toEqual(['B']);
  });

  it('refuses an entry without a name', () => {
    expect(service.save(draft({ name: '  ' }), null)).toBe(false);
    expect(service.items()).toEqual([]);
  });

  it('keeps entries that another tab saved', () => {
    const otherTab: FlyAwayService = reload();
    otherTab.save(draft({ name: 'From the other tab' }), null);

    service.save(draft({ name: 'From this tab' }), null);

    expect(service.items()).toHaveLength(2);
  });

  it('reports a failed save and leaves the list unchanged', () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new DOMException('full', 'QuotaExceededError');
    });

    expect(service.save(draft({ name: 'A' }), null)).toBe(false);
    expect(service.items()).toEqual([]);
  });

  it('restores a backup, and an old backup does not undo newer edits', () => {
    service.save(draft({ name: 'A' }), null);
    const id: string = service.items()[0].id;
    const backup: string = service.exportJson();

    localStorage.clear();
    service = reload();
    expect(service.importJson(backup)).toBe(1);
    expect(service.items()[0].name).toBe('A');

    const newer: FlyAwayItem = { ...service.items()[0], name: 'Edited later', updatedAt: '2999-01-01T00:00:00.000Z' };
    localStorage.setItem(FLY_AWAY_STORAGE_KEY, JSON.stringify([newer]));
    expect(service.importJson(backup)).toBe(0);
    service = reload();
    expect(service.items().find((item: FlyAwayItem) => item.id === id)?.name).toBe('Edited later');
  });

  it('keeps imported research when the entry is edited, and drops unusable parts', () => {
    const entry = { id: 'a', kind: 'application', name: 'MSc', info: [
      { section: 'professors', title: 'Dr. Example', text: 'Vision', link: 'example.com/dr' },
      { section: 'unknown', title: 'Dropped' },
      { section: 'costs', title: ' ' }
    ] };
    expect(service.importJson(JSON.stringify([entry]))).toBe(1);

    service.save({ ...service.items()[0], status: 'preparing' }, 'a');

    expect(service.items()[0].status).toBe('preparing');
    expect(service.items()[0].info).toEqual([
      { section: 'professors', title: 'Dr. Example', text: 'Vision', link: 'https://example.com/dr', mail: null }
    ]);
  });

  it('updates the research of an entry that was edited here, and keeps the edits', () => {
    const file = (title: string): string => JSON.stringify([
      { id: 'a', kind: 'application', name: 'MSc', updatedAt: '2026-01-01T00:00:00.000Z', info: [
        { section: 'emails', title, mail: { to: 'dr@example.com', subject: ' ', body: 'Dear Dr. Example' } }
      ] }
    ]);
    service.importJson(file('First draft'));
    service.save({ ...service.items()[0], status: 'preparing' }, 'a');

    expect(service.importJson(file('Second draft'))).toBe(1);
    expect(service.importJson(file('Second draft'))).toBe(0);

    expect(service.items()[0].status).toBe('preparing');
    expect(service.items()[0].info).toEqual([{
      section: 'emails', title: 'Second draft', text: null, link: null,
      mail: { to: 'dr@example.com', subject: null, body: 'Dear Dr. Example' }
    }]);
  });

  it('reads entries saved before research existed', () => {
    localStorage.setItem(FLY_AWAY_STORAGE_KEY, JSON.stringify([{ id: 'a', kind: 'application', name: 'Old' }]));

    expect(reload().items()[0].info).toEqual([]);
  });

  describe('with the built-in entries', () => {
    const [first]: ReadonlyArray<FlyAwayItem> = FLY_AWAY_ENTRIES;

    beforeEach(() => {
      service = reload(FLY_AWAY_ENTRIES);
    });

    it('shows them without an import, with valid ids, dates and links', () => {
      expect(service.items()).toEqual(FLY_AWAY_ENTRIES);
      expect(new Set(FLY_AWAY_ENTRIES.map((item: FlyAwayItem) => item.id)).size).toBe(FLY_AWAY_ENTRIES.length);
      for (const item of FLY_AWAY_ENTRIES) {
        expect(item.deadline === null || isIsoDate(item.deadline)).toBe(true);
        expect(item.info.every(info => info.link === null || URL.canParse(info.link))).toBe(true);
        expect(item.info.length).toBeGreaterThan(0);
        // The repo is public, so email templates must never name a recipient.
        expect(item.info.every(info => !info.mail?.to && !info.mail?.body.includes('@'))).toBe(true);
      }
      expect(FLY_AWAY_KINDS.every((kind: FlyAwayKind) => service.listByKind(kind, now).length > 0)).toBe(true);
    });

    it('keeps edits and own research, and refreshes the shipped research', () => {
      const own = { section: 'emails' as const, title: 'My draft', text: null, link: null, mail: { to: null, subject: null, body: 'Hello' } };
      const outdated = { ...first.info[0], text: 'Old text' };
      service.save({ ...first, status: 'preparing', info: [outdated, own] }, first.id);

      service = reload(FLY_AWAY_ENTRIES);
      const edited: FlyAwayItem | undefined = service.items().find((item: FlyAwayItem) => item.id === first.id);
      expect(service.items()).toHaveLength(FLY_AWAY_ENTRIES.length);
      expect(edited?.status).toBe('preparing');
      expect(edited?.info).toEqual([...first.info, own]);
    });

    it('keeps a deleted one away after a reload', () => {
      service.save({ ...first, status: 'preparing' }, first.id);
      expect(service.remove(first.id)).toBe(true);

      service = reload(FLY_AWAY_ENTRIES);
      expect(service.items()).toHaveLength(FLY_AWAY_ENTRIES.length - 1);
      expect(service.items().some((item: FlyAwayItem) => item.id === first.id)).toBe(false);
    });

    it('stores and exports only what was changed here', () => {
      service.save(draft({ name: 'Mine' }), null);

      expect((JSON.parse(service.exportJson()) as Array<FlyAwayItem>).map((item: FlyAwayItem) => item.name)).toEqual(['Mine']);
    });
  });

  it('rejects files that are not a backup', () => {
    expect(service.importJson('not json')).toBeNull();
    expect(service.importJson('{"name":"A"}')).toBeNull();
    expect(service.importJson('[{"foo":1}]')).toBeNull();
  });
});
