import { Component, ElementRef, computed, effect, inject, signal, viewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

import {
  FLY_AWAY_KINDS,
  FLY_AWAY_STATUSES,
  FlyAwayChecklistItem,
  FlyAwayDraft,
  FlyAwayItem,
  FlyAwayKind,
  FlyAwayStatus
} from '@models/fly-away.models';
import { FlyAwayService } from '@services/fly-away.service';
import { TranslateService } from '@services/translate.service';
import { daysUntil, formatIsoDate } from '@utils/date.util';

/** Colour of the days left: red, yellow, green, or grey when no deadline is ahead. */
type Urgency = 'urgent' | 'soon' | 'later' | 'none';

/** An entry with the texts its list row shows. */
interface FlyAwayRow {
  item:      FlyAwayItem;
  meta:      string;
  countdown: string;
  urgency:   Urgency;
}

/**
 * The lists (applications, scholarships, professors and migration) and the form
 * that adds or edits an entry.
 */
@Component({
    selector: 'app-fly-away-list',
    imports: [FormsModule, RouterLink],
    templateUrl: './fly-away-list.html',
    styleUrl: './fly-away-list.scss'
})
export class FlyAwayListComponent {
  public readonly t = inject(TranslateService);
  private readonly flyAway = inject(FlyAwayService);

  /** The lists, in tab order. */
  public readonly kinds: ReadonlyArray<FlyAwayKind> = FLY_AWAY_KINDS;

  /** Choices of the status field. */
  public readonly statuses: ReadonlyArray<FlyAwayStatus> = FLY_AWAY_STATUSES;

  /** The list on screen. */
  public readonly kind = signal<FlyAwayKind>('application');

  /** Values of the open form, or null while the list is showing. */
  public readonly draft = signal<FlyAwayDraft | null>(null);

  /** Id of the entry being edited, or null when adding one. */
  public readonly editingId = signal<string | null>(null);

  /** True while the form asks to confirm a delete. */
  public readonly confirmingDelete = signal<boolean>(false);

  /** Result of the last save, import or export, or null. */
  public readonly message = signal<string | null>(null);

  /** Bound to the "add to checklist" input. */
  public newCheck: string | null = null;

  /** Rows of the list on screen. */
  public readonly rows = computed<Array<FlyAwayRow>>(() =>
    this.flyAway.listByKind(this.kind()).map((item: FlyAwayItem) => this.toRow(item)));

  private readonly nameInput = viewChild<ElementRef<HTMLInputElement>>('nameInput');

  constructor() {
    // Start typing right away when the form opens.
    effect(() => this.nameInput()?.nativeElement.focus());
  }

  /**
   * Switches to another list.
   *
   * @param kind - List to show
   */
  public selectKind(kind: FlyAwayKind): void {
    this.kind.set(kind);
    this.message.set(null);
  }

  /** Opens an empty form for the list on screen. */
  public add(): void {
    this.openForm(null, {
      kind: this.kind(),
      name: null,
      organisation: null,
      country: null,
      intake: null,
      opensOn: null,
      deadline: null,
      amount: null,
      link: null,
      status: 'researching',
      checklist: [],
      notes: null,
      info: []
    });
  }

  /**
   * Opens the form with a copy of an entry, so Cancel leaves it unchanged.
   *
   * @param item - Entry to edit
   */
  public edit(item: FlyAwayItem): void {
    this.openForm(item.id, structuredClone(item));
  }

  /** Closes the form without saving. */
  public close(): void {
    this.draft.set(null);
    this.editingId.set(null);
    this.message.set(null);
  }

  /**
   * Saves the form and goes back to the list. The form stays open when the
   * browser could not store the entry, so nothing typed is lost.
   */
  public save(): void {
    const draft: FlyAwayDraft | null = this.draft();
    if (!draft?.name?.trim()) {
      this.nameInput()?.nativeElement.focus();
      return;
    }
    this.addCheck();
    if (this.flyAway.save(draft, this.editingId())) {
      this.close();
    } else {
      this.message.set(this.t.t('fly_away.save_failed'));
    }
  }

  /** Deletes the entry being edited and goes back to the list. */
  public remove(): void {
    const id: string | null = this.editingId();
    if (id && this.flyAway.remove(id)) {
      this.close();
    } else {
      this.message.set(this.t.t('fly_away.save_failed'));
    }
  }

  /**
   * Moves the typed text into the checklist.
   *
   * @param event - Enter key press, stopped so that it does not submit the form
   */
  public addCheck(event?: Event): void {
    event?.preventDefault();
    const label: string | undefined = this.newCheck?.trim();
    if (label) {
      this.draft()?.checklist.push({ label, done: false });
    }
    this.newCheck = null;
  }

  /**
   * Removes a line from the checklist.
   *
   * @param check - Line to remove
   */
  public removeCheck(check: FlyAwayChecklistItem): void {
    const checklist: Array<FlyAwayChecklistItem> | undefined = this.draft()?.checklist;
    checklist?.splice(checklist.indexOf(check), 1);
  }

  /** Downloads every list as a JSON backup file. */
  public exportFile(): void {
    const url: string = URL.createObjectURL(new Blob([this.flyAway.exportJson()], { type: 'application/json' }));
    const anchor: HTMLAnchorElement = document.createElement('a');
    anchor.href = url;
    anchor.download = `fly-away-${new Date().toISOString().slice(0, 10)}.json`;
    anchor.click();
    URL.revokeObjectURL(url);
  }

  /**
   * Restores entries from a backup file.
   *
   * @param event - Change event of the file input
   */
  public async importFile(event: Event): Promise<void> {
    const input: HTMLInputElement = event.target as HTMLInputElement;
    const file: File | undefined = input.files?.[0];
    if (!file) {
      return;
    }
    const count: number | null = this.flyAway.importJson(await file.text());
    // Lets the same file be picked again.
    input.value = '';
    this.message.set(count === null
      ? this.t.t('fly_away.import_failed')
      : `${this.t.t('fly_away.import_done')} ${count}`);
  }

  /**
   * Shows the form.
   *
   * @param id - Id of the entry to edit, or null for a new one
   * @param draft - Values to start from
   */
  private openForm(id: string | null, draft: FlyAwayDraft): void {
    this.newCheck = null;
    this.message.set(null);
    this.confirmingDelete.set(false);
    this.editingId.set(id);
    this.draft.set(draft);
  }

  /**
   * Prepares the texts of a list row.
   *
   * @param item - Entry to show
   * @returns The row
   */
  private toRow(item: FlyAwayItem): FlyAwayRow {
    const sent: boolean = this.flyAway.isSent(item);
    const opensLater: boolean = !sent && item.opensOn !== null && (daysUntil(item.opensOn) ?? 0) > 0;
    const done: number = item.checklist.filter((check: FlyAwayChecklistItem) => check.done).length;
    const days: number | null = item.deadline ? daysUntil(item.deadline) : null;
    return {
      item,
      meta: [
        item.organisation,
        item.country,
        item.intake,
        opensLater && item.opensOn ? `${this.t.t('fly_away.opens')} ${formatIsoDate(item.opensOn)}` : null,
        item.deadline ? `${this.t.t('fly_away.due')} ${formatIsoDate(item.deadline)}` : null,
        item.checklist.length ? `${done}/${item.checklist.length} ${this.t.t('fly_away.done')}` : null
      ].filter(Boolean).join(' · '),
      countdown: this.countdown(days),
      urgency: sent ? 'none' : this.urgency(days)
    };
  }

  /**
   * Picks the colour of the days left.
   *
   * @param days - Days left, negative when the deadline has passed, or null without one
   * @returns Red within a week, yellow within 30 days, green after that, else grey
   */
  private urgency(days: number | null): Urgency {
    if (days === null || days < 0) {
      return 'none';
    }
    if (days <= 7) {
      return 'urgent';
    }
    return days <= 30 ? 'soon' : 'later';
  }

  /**
   * Words the time left until a deadline.
   *
   * @param days - Days left, negative when the deadline has passed, or null without one
   * @returns Text such as "12 days left"
   */
  private countdown(days: number | null): string {
    if (days === null) {
      return this.t.t('fly_away.no_deadline');
    }
    if (days < 0) {
      return this.t.t('fly_away.passed');
    }
    if (days === 0) {
      return this.t.t('fly_away.today');
    }
    return days === 1 ? this.t.t('fly_away.day_left') : this.t.t('fly_away.days_left').replace('{n}', String(days));
  }
}
