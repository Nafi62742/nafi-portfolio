import { Component, afterNextRender, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, ParamMap, RouterLink } from '@angular/router';

import {
  FLY_AWAY_GROUPS,
  FlyAwayChecklistItem,
  FlyAwayDraft,
  FlyAwayGroup,
  FlyAwayInfo,
  FlyAwayItem,
  FlyAwaySection
} from '@models/fly-away.models';
import { TAKA_RATES_DATE, TAKA_RATES_LINK, takaAmounts } from '@pages/fly-away/data/fly-away-taka';
import { FlyAwayDueComponent } from '@pages/fly-away/due/fly-away-due';
import { FlyAwayService } from '@services/fly-away.service';
import { TranslateService } from '@services/translate.service';
import { formatIsoDate } from '@utils/date.util';

/** A labelled value in the summary of an entry. */
interface FlyAwayDetail {
  label: string;
  value: string;
}

/**
 * The details of one entry: a summary of its fields, then its research as a row
 * of groups and the sub-pages of the open group. The research ships with the
 * site or comes from an imported file.
 */
@Component({
    selector: 'app-fly-away-info',
    imports: [RouterLink, FlyAwayDueComponent],
    templateUrl: './fly-away-info.html',
    styleUrl: './fly-away-info.scss'
})
export class FlyAwayInfoComponent {
  public readonly t = inject(TranslateService);
  private readonly flyAway = inject(FlyAwayService);
  private readonly params = toSignal<ParamMap>(inject(ActivatedRoute).paramMap);

  /** The entry in the URL, or undefined when this browser does not have it. */
  public readonly item = computed<FlyAwayItem | undefined>(() =>
    this.flyAway.items().find((item: FlyAwayItem) => item.id === this.params()?.get('id')));

  /** The filled-in fields, with their labels. */
  public readonly details = computed<Array<FlyAwayDetail>>(() => {
    const item: FlyAwayItem | undefined = this.item();
    if (!item) {
      return [];
    }
    const fields: Array<[string, string | null]> = [
      ['deadline', item.deadline && formatIsoDate(item.deadline)],
      ['opens_on', item.opensOn && formatIsoDate(item.opensOn)],
      ['country', item.country],
      ['intake', item.intake],
      ['amount_' + item.kind, item.amount],
      ['in_taka', takaAmounts(item.amount, item.country)]
    ];
    return fields.flatMap(([key, value]: [string, string | null]) =>
      value ? [{ label: this.t.t('fly_away.' + key), value }] : []);
  });

  /** Number of finished checklist lines. */
  public readonly doneCount = computed<number>(() =>
    this.item()?.checklist.filter((check: FlyAwayChecklistItem) => check.done).length ?? 0);

  /** Menu groups, without the sections and groups that have no content. */
  public readonly groups = computed<Array<FlyAwayGroup>>(() =>
    FLY_AWAY_GROUPS
      .map(({ name, sections }): FlyAwayGroup => ({
        name,
        sections: [...sections].filter((section: FlyAwaySection) =>
          this.item()?.info.some((info: FlyAwayInfo) => info.section === section))
      }))
      .filter((group: FlyAwayGroup) => group.sections.length > 0));

  /** The group that holds the section in the URL, or the first one. */
  public readonly group = computed<FlyAwayGroup | undefined>(() =>
    this.groups().find((group: FlyAwayGroup) =>
      group.sections.some((section: FlyAwaySection) => section === this.params()?.get('section'))) ?? this.groups()[0]);

  /** The section in the URL, or the first one of the open group. */
  public readonly section = computed<FlyAwaySection | undefined>(() =>
    this.group()?.sections.find((section: FlyAwaySection) => section === this.params()?.get('section'))
      ?? this.group()?.sections[0]);

  /** Content of the open section. */
  public readonly entries = computed<Array<FlyAwayInfo>>(() =>
    this.item()?.info.filter((info: FlyAwayInfo) => info.section === this.section()) ?? []);

  /** Says which day's rates the taka amounts use, or null when the entry has none. */
  public readonly takaNote = computed<string | null>(() => {
    const item: FlyAwayItem | undefined = this.item();
    const texts: Array<string | null> = item ? [item.amount, ...item.info.map((info: FlyAwayInfo) => info.text)] : [];
    return texts.some((text: string | null) => takaAmounts(text, item?.country ?? null))
      ? this.t.t('fly_away.taka_note').replace('{date}', formatIsoDate(TAKA_RATES_DATE))
      : null;
  });

  /** Page the exchange rates come from. */
  public readonly takaLink: string = TAKA_RATES_LINK;

  /** The text copied last, so its button can say so. */
  public readonly copied = signal<string | null>(null);

  /** Result of the last copy, read out by screen readers. */
  public readonly message = signal<string | null>(null);

  constructor() {
    afterNextRender(() => window.scrollTo({ top: 0, behavior: 'instant' }));
  }

  /**
   * Ticks or clears a checklist line and saves the entry.
   *
   * @param item - Entry that has the line
   * @param index - Position of the line
   */
  public toggleCheck(item: FlyAwayItem, index: number): void {
    const draft: FlyAwayDraft = structuredClone(item);
    draft.checklist[index].done = !draft.checklist[index].done;
    this.message.set(this.flyAway.save(draft, item.id) ? null : this.t.t('fly_away.save_failed'));
  }

  /**
   * Copies part of a draft email.
   *
   * @param value - Text to copy
   */
  public async copy(value: string): Promise<void> {
    try {
      await navigator.clipboard.writeText(value);
      this.copied.set(value);
      this.message.set(this.t.t('fly_away.copied'));
    } catch {
      this.copied.set(null);
      this.message.set(this.t.t('fly_away.copy_failed'));
    }
  }

  /**
   * Converts the amounts in a fact to taka.
   *
   * @param text - Text of the fact
   * @returns The amounts in taka, or null when it has none
   */
  public taka(text: string): string | null {
    return takaAmounts(text, this.item()?.country ?? null);
  }

  /**
   * Shortens a link to its site name.
   *
   * @param link - Full address
   * @returns The host without "www.", or the address when it is not valid
   */
  public siteName(link: string): string {
    return URL.canParse(link) ? new URL(link).hostname.replace(/^www\./, '') : link;
  }
}
