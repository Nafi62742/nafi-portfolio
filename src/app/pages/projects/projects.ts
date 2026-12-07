import { AfterViewInit, Component, ElementRef, NgZone, OnDestroy, ViewChild, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

import { Project } from '@models/portfolio.models';
import { PortfolioService } from '@services/portfolio.service';
import { TranslateService } from '@services/translate.service';

/** Project origin filter. */
export type ProjectFilter = 'all' | 'office' | 'personal';

/** Pre-computed view model for one card, so templates do no per-frame work. */
interface ProjectCard {
  project: Project;
  slug:    string;
  reach:   Array<string>;
}

/**
 * Projects section: origin filter (All / XORGeek / Personal) and clean
 * accent-tinted cards with a light staggered entrance and desktop-only hover motion.
 *
 * Performance notes:
 * - No backdrop-filter or images on cards; decoration is static CSS gradients.
 * - Entrance animation uses transform/opacity only and starts when the grid is in view.
 */
@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './projects.html',
  styleUrl: './projects.scss'
})
export class ProjectsComponent implements AfterViewInit, OnDestroy {
  @ViewChild('grid', { static: true })
  private readonly gridRef!: ElementRef<HTMLElement>;

  private readonly portfolio = inject(PortfolioService);
  private readonly ngZone = inject(NgZone);
  public readonly t = inject(TranslateService);

  /** Number of projects displayed before expanding. */
  public readonly initialCount: number = 6;

  /** Whether every project in the current filter is shown. */
  public readonly showAll = signal<boolean>(false);

  /** Active origin filter. */
  public readonly filter = signal<ProjectFilter>('all');

  /** True once the grid has scrolled into view (starts the entrance animation). */
  public readonly inView = signal<boolean>(false);

  /** All cards, pre-computed once. */
  private readonly cards: Array<ProjectCard> = this.portfolio.getProjects().map((p: Project) => this.toCard(p));

  /** Count of client (XORGeek) projects. */
  public readonly officeCount: number = this.cards.filter((c: ProjectCard) => c.project.category === 'office').length;

  /** Count of personal projects. */
  public readonly personalCount: number = this.cards.length - this.officeCount;

  /** Filter tabs with counts. */
  public readonly filters: Array<{ key: ProjectFilter; labelKey: string; count: number }> = [
    { key: 'all',      labelKey: 'projects.filter_all',      count: this.cards.length },
    { key: 'office',   labelKey: 'projects.filter_office',   count: this.officeCount },
    { key: 'personal', labelKey: 'projects.filter_personal', count: this.personalCount }
  ];

  /** Cards matching the active filter. */
  public readonly filteredCards = computed<Array<ProjectCard>>(() => {
    const f: ProjectFilter = this.filter();
    return f === 'all' ? this.cards : this.cards.filter((c: ProjectCard) => c.project.category === f);
  });

  /** Cards currently rendered. */
  public readonly visibleCards = computed<Array<ProjectCard>>(() =>
    this.showAll() ? this.filteredCards() : this.filteredCards().slice(0, this.initialCount)
  );

  /** Section subtitle with live counts. */
  public readonly subtitle: string = this.t.t('projects.subtitle_tpl')
    .replace('{office}', String(this.officeCount))
    .replace('{personal}', String(this.personalCount));

  private observer: IntersectionObserver | null = null;

  /**
   * Starts the in-view observer.
   */
  public ngAfterViewInit(): void {
    const grid: HTMLElement = this.gridRef.nativeElement;

    if (typeof IntersectionObserver === 'undefined') {
      this.inView.set(true);
    } else {
      this.observer = new IntersectionObserver(
        (entries: Array<IntersectionObserverEntry>) => {
          if (entries.some((e: IntersectionObserverEntry) => e.isIntersecting)) {
            this.ngZone.run(() => this.inView.set(true));
            this.observer?.disconnect();
            this.observer = null;
          }
        },
        { threshold: 0.08, rootMargin: '0px 0px -8% 0px' }
      );
      this.observer.observe(grid);
    }

  }

  /**
   * Disconnects the in-view observer.
   */
  public ngOnDestroy(): void {
    this.observer?.disconnect();
  }

  /**
   * Switches the origin filter and collapses the list.
   *
   * @param key - Filter to activate
   */
  public setFilter(key: ProjectFilter): void {
    if (this.filter() === key) {
      return;
    }
    this.filter.set(key);
    this.showAll.set(false);
  }

  /**
   * Toggles between the first few projects and the full filtered list.
   */
  public toggleShowAll(): void {
    this.showAll.update((v: boolean) => !v);
  }

  /**
   * Builds the card view model for a project.
   *
   * @param p - Project data
   * @returns Card view model with slug and platform labels (e.g. ['Android', 'iOS', 'Cloud'])
   */
  private toCard(p: Project): ProjectCard {
    const stack: string = p.tech.join(' ').toLowerCase();
    const type: string = p.type.toLowerCase();
    const hasWebLink: boolean = Boolean(p.link) && !/drive\.google\.com/.test(p.link ?? '');
    const reach: Array<string> = [];

    if (p.playstore || /android/.test(stack)) { reach.push('Android'); }
    if (p.appstore) { reach.push('iOS'); }
    if (reach.length === 0 && /mobile|flutter/.test(type)) { reach.push(this.t.t('projects.reach_mobile')); }
    if (/web/.test(type) || hasWebLink) { reach.push(this.t.t('projects.reach_web')); }
    if (/aws|firebase|supabase|cloud functions/.test(stack)) { reach.push(this.t.t('projects.reach_cloud')); }
    if (/game/.test(type)) { reach.push(this.t.t('projects.reach_game')); }

    return {
      project: p,
      slug: p.name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      reach
    };
  }
}
