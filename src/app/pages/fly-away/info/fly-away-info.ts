import { Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, ParamMap, RouterLink } from '@angular/router';

import { FLY_AWAY_GROUPS, FlyAwayGroup, FlyAwayInfo, FlyAwayItem, FlyAwaySection } from '@models/fly-away.models';
import { FlyAwayService } from '@services/fly-away.service';
import { TranslateService } from '@services/translate.service';

/**
 * Research about one application: a row of groups, and the sub-pages of the
 * open group. The content ships with the site or comes from an imported file.
 */
@Component({
    selector: 'app-fly-away-info',
    imports: [RouterLink],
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

  /** The text copied last, so its button can say so. */
  public readonly copied = signal<string | null>(null);

  /** Result of the last copy, read out by screen readers. */
  public readonly message = signal<string | null>(null);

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
   * Shortens a link to its site name.
   *
   * @param link - Full address
   * @returns The host without "www.", or the address when it is not valid
   */
  public siteName(link: string): string {
    return URL.canParse(link) ? new URL(link).hostname.replace(/^www\./, '') : link;
  }
}
