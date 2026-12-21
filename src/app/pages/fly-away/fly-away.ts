import { Component, ElementRef, OnDestroy, computed, effect, inject, signal, viewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Meta, Title } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';

import {
  FLY_AWAY_STATUSES,
  FlyAwayChecklistItem,
  FlyAwayDraft,
  FlyAwayItem,
  FlyAwayKind,
  FlyAwayStatus
} from '@models/fly-away.models';
import { FlyAwayService } from '@services/fly-away.service';
import { ThemeService } from '@services/theme.service';
import { TranslateService } from '@services/translate.service';
import { daysUntil, formatIsoDate } from '@utils/date.util';

/** How close a deadline is, which sets its colour. */
type Urgency = 'urgent' | 'soon' | 'later';

/** An entry with the texts its list row shows. */
interface FlyAwayRow {
  item:      FlyAwayItem;
  meta:      string;
  countdown: string | null;
  urgency:   Urgency;
}

/**
 * Private tracker for university applications and scholarships: one page with
 * two lists and one form. It has its own header, so AppComponent hides the
 * portfolio navbar and footer here.
 */
@Component({
    selector: 'app-fly-away',
    imports: [FormsModule, RouterLink],
    templateUrl: './fly-away.html',
    styleUrl: './fly-away.scss'
})
export class FlyAwayComponent implements OnDestroy {
  public readonly t = inject(TranslateService);
  public readonly theme = inject(ThemeService);
  private readonly flyAway = inject(FlyAwayService);
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);

  /** The two lists, in tab order. */
  public readonly kinds: Array<FlyAwayKind> = ['application', 'scholarship'];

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
  private readonly portfolioTitle: string = this.title.getTitle();
  private readonly portfolioRobots: string = this.meta.getTag('name="robots"')?.content ?? 'index, follow';

  constructor() {
    this.title.setTitle(this.t.t('fly_away.title'));
    this.meta.updateTag({ name: 'robots', content: 'noindex, nofollow' });
    // Start typing right away when the form opens.
    effect(() => this.nameInput()?.nativeElement.focus());
  }

  public ngOnDestroy(): void {
    this.title.setTitle(this.portfolioTitle);
    this.meta.updateTag({ name: 'robots', content: this.portfolioRobots });
  }

  /**
   * Switches between applications and scholarships.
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
      notes: null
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

  /** Downloads both lists as a JSON backup file. */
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
    const days: number | null = item.deadline && !sent ? daysUntil(item.deadline) : null;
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
      countdown: days === null ? null : this.countdown(days),
      urgency: days === null || days < 0 || days > 30 ? 'later' : days <= 7 ? 'urgent' : 'soon'
    };
  }

  /**
   * Words the time left until a deadline.
   *
   * @param days - Days left; negative when it has passed
   * @returns Text such as "in 12 days"
   */
  private countdown(days: number): string {
    if (days < 0) {
      return this.t.t('fly_away.passed');
    }
    if (days === 0) {
      return this.t.t('fly_away.today');
    }
    return days === 1 ? this.t.t('fly_away.tomorrow') : this.t.t('fly_away.in_days').replace('{n}', String(days));
  }
}
