import { Component, ElementRef, Injector, afterNextRender, computed, inject, signal, viewChild } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, ParamMap, Router, RouterLink } from '@angular/router';

import {
  FLY_AWAY_KINDS,
  FLY_AWAY_STATUSES,
  FlyAwayChecklistItem,
  FlyAwayDraft,
  FlyAwayItem,
  FlyAwayKind,
  FlyAwayStatus
} from '@models/fly-away.models';
import { FlyAwayDueComponent } from '@pages/fly-away/due/fly-away-due';
import { FlyAwayService } from '@services/fly-away.service';
import { TranslateService } from '@services/translate.service';
import { daysUntil, formatIsoDate } from '@utils/date.util';

/** An entry with the small text its list row shows. */
interface FlyAwayRow {
  item: FlyAwayItem;
  meta: string;
}

/**
 * The lists (applications, scholarships, professors and migration) and the form
 * that adds or edits an entry. The URL holds the open tab (`?tab=`), and `?edit=`
 * opens the form of an entry straight from its details page.
 */
@Component({
    selector: 'app-fly-away-list',
    imports: [FormsModule, RouterLink, FlyAwayDueComponent],
    templateUrl: './fly-away-list.html',
    styleUrl: './fly-away-list.scss'
})
export class FlyAwayListComponent {
  public readonly t = inject(TranslateService);
  private readonly flyAway = inject(FlyAwayService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private readonly injector = inject(Injector);
  private readonly query = toSignal<ParamMap>(this.route.queryParamMap);

  /** The lists, in tab order. */
  public readonly kinds: ReadonlyArray<FlyAwayKind> = FLY_AWAY_KINDS;

  /** Choices of the status field. */
  public readonly statuses: ReadonlyArray<FlyAwayStatus> = FLY_AWAY_STATUSES;

  /** The list on screen, from the URL. */
  public readonly kind = computed<FlyAwayKind>(() =>
    FLY_AWAY_KINDS.find((kind: FlyAwayKind) => kind === this.query()?.get('tab')) ?? 'application');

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

  /** Id of the details page that opened the form, or null when the list did. */
  private openedFrom: string | null = null;

  constructor() {
    const id: string | null = this.route.snapshot.queryParamMap.get('edit');
    const item: FlyAwayItem | undefined = this.flyAway.items().find((entry: FlyAwayItem) => entry.id === id);
    if (item) {
      this.openForm(item.id, structuredClone(item));
      this.openedFrom = item.id;
    } else {
      this.restoreScroll();
    }
  }

  /**
   * Switches to another list.
   *
   * @param kind - List to show
   */
  public selectKind(kind: FlyAwayKind): void {
    this.message.set(null);
    this.scrollTo(0);
    void this.router.navigate([], { relativeTo: this.route, queryParams: { tab: kind }, replaceUrl: true });
  }

  /** Keeps the place in the list, to return to it later. */
  public rememberScroll(): void {
    this.flyAway.listScroll = window.scrollY;
  }

  /** Opens an empty form for the list on screen. */
  public add(): void {
    this.rememberScroll();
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
    // Start typing right away. Not when editing, where a phone keyboard would hide the form.
    afterNextRender(() => this.nameInput()?.nativeElement.focus({ preventScroll: true }), { injector: this.injector });
  }

  /**
   * Opens the form with a copy of an entry, so Cancel leaves it unchanged.
   *
   * @param item - Entry to edit
   */
  public edit(item: FlyAwayItem): void {
    this.rememberScroll();
    this.openForm(item.id, structuredClone(item));
  }

  /** Closes the form without saving and goes back to the page that opened it. */
  public close(): void {
    if (this.openedFrom) {
      void this.router.navigate(['/fly-away', this.openedFrom], { replaceUrl: true });
      return;
    }
    this.draft.set(null);
    this.editingId.set(null);
    this.message.set(null);
    this.restoreScroll();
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
      if (this.openedFrom) {
        // Its details page is gone, so show the list and drop `?edit=` from the URL.
        this.openedFrom = null;
        this.selectKind(this.kind());
      }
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
    this.scrollTo(0);
  }

  /** Goes back to the remembered place in the list, once. */
  private restoreScroll(): void {
    this.scrollTo(this.flyAway.listScroll);
    this.flyAway.listScroll = 0;
  }

  /**
   * Scrolls the page after the next render.
   *
   * @param top - Distance from the top, in pixels
   */
  private scrollTo(top: number): void {
    afterNextRender(() => window.scrollTo({ top, behavior: 'instant' }), { injector: this.injector });
  }

  /**
   * Prepares a list row.
   *
   * @param item - Entry to show
   * @returns The row
   */
  private toRow(item: FlyAwayItem): FlyAwayRow {
    const sent: boolean = this.flyAway.isSent(item);
    const opensLater: boolean = !sent && item.opensOn !== null && (daysUntil(item.opensOn) ?? 0) > 0;
    const done: number = item.checklist.filter((check: FlyAwayChecklistItem) => check.done).length;
    return {
      item,
      meta: [
        item.organisation,
        item.country,
        item.intake,
        opensLater && item.opensOn ? `${this.t.t('fly_away.opens')} ${formatIsoDate(item.opensOn)}` : null,
        item.deadline ? `${this.t.t('fly_away.due')} ${formatIsoDate(item.deadline)}` : null,
        item.checklist.length ? `${done}/${item.checklist.length} ${this.t.t('fly_away.done')}` : null
      ].filter(Boolean).join(' · ')
    };
  }
}
