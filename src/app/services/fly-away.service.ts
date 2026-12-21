import { Injectable, signal } from '@angular/core';

import {
  FLY_AWAY_STATUSES,
  FlyAwayChecklistItem,
  FlyAwayDraft,
  FlyAwayItem,
  FlyAwayKind,
  FlyAwayStatus
} from '@models/fly-away.models';
import { daysUntil, isIsoDate } from '@utils/date.util';

/** localStorage key that holds every entry as a JSON array. */
export const FLY_AWAY_STORAGE_KEY: string = 'fly-away-items';

/** Statuses that need no more work before the deadline. */
const SENT_STATUSES: ReadonlyArray<FlyAwayStatus> = ['submitted', 'accepted', 'rejected'];

/**
 * Stores the university applications and scholarships of the Fly Away page.
 * Entries live only in this browser's localStorage; nothing is sent anywhere.
 */
@Injectable({ providedIn: 'root' })
export class FlyAwayService {
  private readonly _items = signal<Array<FlyAwayItem>>(this.read());

  /** Every saved entry, in no particular order. */
  public readonly items = this._items.asReadonly();

  /**
   * Lists the entries of one kind: upcoming deadlines first (nearest at the
   * top), then entries without a deadline, passed deadlines, and sent ones.
   *
   * @param kind - Which list to return
   * @param now - Current time
   * @returns The sorted entries
   */
  public listByKind(kind: FlyAwayKind, now: Date = new Date()): Array<FlyAwayItem> {
    return this._items()
      .filter((item: FlyAwayItem) => item.kind === kind)
      .sort((a: FlyAwayItem, b: FlyAwayItem) =>
        this.sortGroup(a, now) - this.sortGroup(b, now)
        || (a.deadline ?? '').localeCompare(b.deadline ?? '')
        || a.name.localeCompare(b.name));
  }

  /**
   * Tells whether an entry has been sent, so its deadline no longer matters.
   *
   * @param item - Entry to check
   * @returns True when it is submitted, accepted or rejected
   */
  public isSent(item: FlyAwayItem): boolean {
    return SENT_STATUSES.includes(item.status);
  }

  /**
   * Adds an entry, or updates the one with the given id.
   *
   * @param draft - Form values; a name is required
   * @param id - Id of the entry to update, or null to add a new one
   * @returns False when the name is missing or the browser refused to store it
   */
  public save(draft: FlyAwayDraft, id: string | null): boolean {
    const now: string = new Date().toISOString();
    const current: Array<FlyAwayItem> = this.read();
    const existing: FlyAwayItem | undefined = current.find((item: FlyAwayItem) => item.id === id);
    const saved: FlyAwayItem | null = this.parseItem({
      ...draft,
      id: id ?? crypto.randomUUID(),
      createdAt: existing?.createdAt ?? now,
      updatedAt: now
    });
    if (!saved) {
      return false;
    }
    return this.write([...current.filter((item: FlyAwayItem) => item.id !== saved.id), saved]);
  }

  /**
   * Deletes an entry for good.
   *
   * @param id - Id of the entry
   * @returns False when the browser refused to store the change
   */
  public remove(id: string): boolean {
    return this.write(this.read().filter((item: FlyAwayItem) => item.id !== id));
  }

  /**
   * Builds the text of a backup file with both lists.
   *
   * @returns The entries as formatted JSON
   */
  public exportJson(): string {
    return JSON.stringify(this.read(), null, 2);
  }

  /**
   * Merges a backup into the saved entries. When both have the same entry, the
   * one edited last wins, so an old backup never overwrites newer work.
   *
   * @param text - Content of a file made by `exportJson()`
   * @returns How many entries were added or updated, or null when the file is
   * not a backup or could not be stored
   */
  public importJson(text: string): number | null {
    const incoming: Array<FlyAwayItem> | null = this.parseList(text);
    if (!incoming) {
      return null;
    }
    const merged: Map<string, FlyAwayItem> = new Map(this.read().map((item: FlyAwayItem) => [item.id, item]));
    let changed: number = 0;
    for (const item of incoming) {
      const existing: FlyAwayItem | undefined = merged.get(item.id);
      if (!existing || item.updatedAt > existing.updatedAt) {
        merged.set(item.id, item);
        changed++;
      }
    }
    return this.write([...merged.values()]) ? changed : null;
  }

  /**
   * Ranks an entry for `listByKind()`.
   *
   * @param item - Entry to rank
   * @param now - Current time
   * @returns 0 upcoming, 1 no deadline, 2 deadline passed, 3 sent
   */
  private sortGroup(item: FlyAwayItem, now: Date): number {
    if (this.isSent(item)) {
      return 3;
    }
    const days: number | null = item.deadline ? daysUntil(item.deadline, now) : null;
    if (days === null) {
      return 1;
    }
    return days < 0 ? 2 : 0;
  }

  /**
   * Reads the stored entries. Changes start from this rather than from the
   * signal, so a second open tab cannot overwrite what the first one saved.
   *
   * @returns The stored entries, or an empty list
   */
  private read(): Array<FlyAwayItem> {
    try {
      return this.parseList(localStorage.getItem(FLY_AWAY_STORAGE_KEY) ?? '[]') ?? [];
    } catch {
      return [];
    }
  }

  /**
   * Stores the entries and refreshes the signal.
   *
   * @param items - The full new list
   * @returns False when storage is full or blocked
   */
  private write(items: Array<FlyAwayItem>): boolean {
    try {
      localStorage.setItem(FLY_AWAY_STORAGE_KEY, JSON.stringify(items));
    } catch {
      return false;
    }
    this._items.set(items);
    return true;
  }

  /**
   * Parses a JSON array of entries and skips the ones that are not valid.
   *
   * @param text - JSON text
   * @returns The valid entries, or null when the text holds no entry list
   */
  private parseList(text: string): Array<FlyAwayItem> | null {
    let data: unknown;
    try {
      data = JSON.parse(text);
    } catch {
      return null;
    }
    if (!Array.isArray(data)) {
      return null;
    }
    const items: Array<FlyAwayItem> = data
      .map((value: unknown) => this.parseItem(value))
      .filter((item: FlyAwayItem | null): item is FlyAwayItem => item !== null);
    return data.length > 0 && items.length === 0 ? null : items;
  }

  /**
   * Turns an unknown value into a clean entry: trims text, stores empty fields
   * as null and drops invalid dates.
   *
   * @param value - Form values, or one element of a backup file
   * @returns The entry, or null when it has no id, name or known kind
   */
  private parseItem(value: unknown): FlyAwayItem | null {
    if (typeof value !== 'object' || value === null) {
      return null;
    }
    const raw = value as Partial<Record<keyof FlyAwayItem, unknown>>;
    const id: string | null = this.text(raw.id);
    const name: string | null = this.text(raw.name);
    if (!id || !name || (raw.kind !== 'application' && raw.kind !== 'scholarship')) {
      return null;
    }
    const createdAt: string = this.text(raw.createdAt) ?? new Date().toISOString();
    return {
      id,
      kind: raw.kind,
      name,
      organisation: this.text(raw.organisation),
      country: this.text(raw.country),
      intake: this.text(raw.intake),
      opensOn: this.date(raw.opensOn),
      deadline: this.date(raw.deadline),
      amount: this.text(raw.amount),
      link: this.webLink(raw.link),
      status: FLY_AWAY_STATUSES.find((status: FlyAwayStatus) => status === raw.status) ?? 'researching',
      checklist: this.checklist(raw.checklist),
      notes: this.text(raw.notes),
      createdAt,
      updatedAt: this.text(raw.updatedAt) ?? createdAt
    };
  }

  /**
   * Cleans an optional text field.
   *
   * @param value - Raw value
   * @returns The trimmed text, or null when empty or not text
   */
  private text(value: unknown): string | null {
    return typeof value === 'string' ? value.trim() || null : null;
  }

  /**
   * Cleans an optional date field.
   *
   * @param value - Raw value
   * @returns The `YYYY-MM-DD` date, or null when it is not a real date
   */
  private date(value: unknown): string | null {
    const text: string | null = this.text(value);
    return text && isIsoDate(text) ? text : null;
  }

  /**
   * Cleans an optional link, adding `https://` when it was typed without it.
   *
   * @param value - Raw value
   * @returns An http(s) link, or null when empty
   */
  private webLink(value: unknown): string | null {
    const text: string | null = this.text(value);
    return !text || /^https?:\/\//i.test(text) ? text : `https://${text}`;
  }

  /**
   * Cleans the checklist and drops lines without text.
   *
   * @param value - Raw value
   * @returns The checklist
   */
  private checklist(value: unknown): Array<FlyAwayChecklistItem> {
    if (!Array.isArray(value)) {
      return [];
    }
    return value.flatMap((entry: Partial<FlyAwayChecklistItem> | null) => {
      const label: string | null = this.text(entry?.label);
      return label ? [{ label, done: entry?.done === true }] : [];
    });
  }
}
