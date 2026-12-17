import { AfterViewInit, Component, DestroyRef, ElementRef, NgZone, OnDestroy, QueryList, ViewChild, ViewChildren, computed, inject, signal, ChangeDetectionStrategy } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';

import { Project } from '@models/portfolio.models';
import { PortfolioService } from '@services/portfolio.service';
import { TranslateService } from '@services/translate.service';

/** Project origin filter. */
export type ProjectFilter = 'all' | 'office' | 'personal';

/** Pre-computed view model for one card, so templates do no per-frame work. */
interface ProjectCard {
  project:  Project;
  slug:     string;
  reach:    Array<string>;
  /** Lower-cased name, type, description, tech and platforms, for search. */
  haystack: string;
}

/** Filter tab with its live count. */
interface FilterTab {
  key:      ProjectFilter;
  labelKey: string;
  count:    number;
}

/** A card that just crossed the show threshold, with its position for stagger ordering. */
interface EnteringCard {
  el:      HTMLElement;
  top:     number;
  left:    number;
  fromTop: boolean;
}

/**
 * Projects section: search, origin filter (All / XORGeek / Personal) and clean
 * accent-tinted cards with a staggered scroll reveal and desktop-only hover motion.
 *
 * Performance notes:
 * - No backdrop-filter or images on cards; decoration is static CSS gradients.
 * - Each card animates (transform/opacity only) every time it enters the viewport,
 *   from below when scrolling down and from above when scrolling up. The observer
 *   runs outside Angular and only toggles classes, so scrolling never triggers
 *   change detection.
 */
@Component({
    selector: 'app-projects',
    imports: [RouterLink],
    templateUrl: './projects.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrl: './projects.scss'
})
export class ProjectsComponent implements AfterViewInit, OnDestroy {
  @ViewChild('grid', { static: true })
  private readonly gridRef!: ElementRef<HTMLElement>;

  @ViewChildren('card', { read: ElementRef })
  private readonly cardRefs!: QueryList<ElementRef<HTMLElement>>;

  private readonly portfolio = inject(PortfolioService);
  private readonly ngZone = inject(NgZone);
  private readonly destroyRef = inject(DestroyRef);
  public readonly t = inject(TranslateService);

  /** Number of projects displayed before expanding. */
  public readonly initialCount: number = 6;

  /** Whether every project in the current filter is shown. */
  public readonly showAll = signal<boolean>(false);

  /** Active origin filter. */
  public readonly filter = signal<ProjectFilter>('all');

  /** All cards, pre-computed once. */
  private readonly cards: Array<ProjectCard> = this.portfolio.getProjects().map((p: Project) => this.toCard(p));

  /** Count of client (XORGeek) projects. */
  public readonly officeCount: number = this.cards.filter((c: ProjectCard) => c.project.category === 'office').length;

  /** Count of personal projects. */
  public readonly personalCount: number = this.cards.length - this.officeCount;

  /** Raw search text as typed. */
  public readonly query = signal<string>('');

  /** Search words, lower-cased; every word must match. */
  private readonly terms = computed<Array<string>>(() =>
    this.query().toLowerCase().split(/\s+/).filter((w: string) => w.length > 0)
  );

  /** True while a search is active. */
  public readonly searching = computed<boolean>(() => this.terms().length > 0);

  /** Cards matching the search, before the origin filter. */
  private readonly matches = computed<Array<ProjectCard>>(() => {
    const terms: Array<string> = this.terms();
    return terms.length === 0
      ? this.cards
      : this.cards.filter((c: ProjectCard) => terms.every((w: string) => c.haystack.includes(w)));
  });

  /** Filter tabs with counts for the current search. */
  public readonly filters = computed<Array<FilterTab>>(() => {
    const found: Array<ProjectCard> = this.matches();
    const office: number = found.filter((c: ProjectCard) => c.project.category === 'office').length;
    return [
      { key: 'all',      labelKey: 'projects.filter_all',      count: found.length },
      { key: 'office',   labelKey: 'projects.filter_office',   count: office },
      { key: 'personal', labelKey: 'projects.filter_personal', count: found.length - office }
    ];
  });

  /** Cards matching the search and the active filter. */
  public readonly filteredCards = computed<Array<ProjectCard>>(() => {
    const f: ProjectFilter = this.filter();
    const found: Array<ProjectCard> = this.matches();
    return f === 'all' ? found : found.filter((c: ProjectCard) => c.project.category === f);
  });

  /** Cards currently rendered: every match while searching, otherwise the first few unless expanded. */
  public readonly visibleCards = computed<Array<ProjectCard>>(() =>
    this.showAll() || this.searching() ? this.filteredCards() : this.filteredCards().slice(0, this.initialCount)
  );

  /** Screen-reader announcement of the result count while searching. */
  public readonly resultsText = computed<string>(() => {
    if (!this.searching()) {
      return '';
    }
    const n: number = this.filteredCards().length;
    return n === 1 ? this.t.t('projects.results_one') : this.t.t('projects.results_tpl').replace('{count}', String(n));
  });

  /** Empty-state message for the current search. */
  public readonly noResultsText = computed<string>(() =>
    this.t.t('projects.no_results').replace('{query}', this.query().trim())
  );

  /** Section subtitle with live counts. */
  public readonly subtitle: string = this.t.t('projects.subtitle_tpl')
    .replace('{office}', String(this.officeCount))
    .replace('{personal}', String(this.personalCount));

  /** Share of a card that must be visible before it animates in. */
  private static readonly SHOW_RATIO: number = 0.12;

  /** Highest stagger index, so a large batch never waits long. */
  private static readonly MAX_STAGGER: number = 5;

  private observer: IntersectionObserver | null = null;

  /** How recently the page must have scrolled up for a card to come in from above (ms). */
  private static readonly UP_WINDOW_MS: number = 250;

  /** Last seen scroll position. */
  private lastScrollY: number = 0;

  /** Time of the last upward scroll, or 0 after a downward one. */
  private lastUpAt: number = 0;

  /** Passive scroll listener that records the scroll direction. */
  private readonly onScroll = (): void => {
    const y: number = window.scrollY;
    if (y < this.lastScrollY) {
      this.lastUpAt = performance.now();
    } else if (y > this.lastScrollY) {
      this.lastUpAt = 0;
    }
    this.lastScrollY = y;
  };

  /** Cards currently watched by the observer. */
  private readonly observed: Set<HTMLElement> = new Set<HTMLElement>();

  /**
   * Starts the per-card scroll reveal and re-syncs it whenever the rendered
   * cards change (filter switch, View all / Show less).
   */
  public ngAfterViewInit(): void {
    if (typeof IntersectionObserver === 'undefined') {
      return; // cards stay visible without `.reveal-ready`
    }

    this.lastScrollY = window.scrollY;
    this.ngZone.runOutsideAngular(() => {
      window.addEventListener('scroll', this.onScroll, { passive: true });
      this.observer = new IntersectionObserver(
        (entries: Array<IntersectionObserverEntry>) => this.onIntersect(entries),
        { threshold: [0, ProjectsComponent.SHOW_RATIO] }
      );
    });

    this.gridRef.nativeElement.classList.add('reveal-ready');
    this.syncObserved();
    this.cardRefs.changes
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => this.syncObserved());
  }

  /**
   * Disconnects the observer and the scroll listener.
   */
  public ngOnDestroy(): void {
    window.removeEventListener('scroll', this.onScroll);
    this.observer?.disconnect();
    this.observer = null;
    this.observed.clear();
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
   * Updates the search from the input.
   *
   * @param event - Input event from the search field
   */
  public onSearch(event: Event): void {
    this.query.set((event.target as HTMLInputElement).value);
  }

  /**
   * Clears the search and returns focus to the field.
   *
   * @param input - The search input element
   */
  public clearSearch(input: HTMLInputElement): void {
    input.value = '';
    this.query.set('');
    input.focus();
  }

  /**
   * Toggles between the first few projects and the full filtered list.
   */
  public toggleShowAll(): void {
    this.showAll.update((v: boolean) => !v);
  }

  /**
   * Observes newly rendered cards and stops observing removed ones.
   */
  private syncObserved(): void {
    const observer: IntersectionObserver | null = this.observer;
    if (!observer) {
      return;
    }

    const current: Set<HTMLElement> = new Set<HTMLElement>(
      this.cardRefs.map((ref: ElementRef<HTMLElement>) => ref.nativeElement)
    );

    this.observed.forEach((el: HTMLElement) => {
      if (!current.has(el)) {
        observer.unobserve(el);
        this.observed.delete(el);
      }
    });

    current.forEach((el: HTMLElement) => {
      if (!this.observed.has(el)) {
        this.resetCard(el);
        observer.observe(el);
        this.observed.add(el);
      } else if (el.dataset['shownKey'] !== undefined && el.dataset['shownKey'] !== el.dataset['key']) {
        // Angular reused this element for another project: replay its entrance.
        this.resetCard(el);
        observer.unobserve(el);
        observer.observe(el);
      }
    });
  }

  /**
   * Clears a card's reveal state so its next intersection animates it in.
   *
   * @param el - Card element
   */
  private resetCard(el: HTMLElement): void {
    el.classList.remove('is-shown', 'from-top');
    delete el.dataset['shownKey'];
  }

  /**
   * Shows cards that scrolled into view and resets cards that fully left it,
   * so the animation replays in both scroll directions.
   *
   * @param entries - Observer entries for cards whose visibility changed
   */
  private onIntersect(entries: Array<IntersectionObserverEntry>): void {
    const entering: Array<EnteringCard> = [];
    const scrollingUp: boolean = this.lastUpAt > 0 && performance.now() - this.lastUpAt < ProjectsComponent.UP_WINDOW_MS;

    for (const entry of entries) {
      const el: HTMLElement = entry.target as HTMLElement;

      if (!entry.isIntersecting) {
        this.resetCard(el);
        continue;
      }

      if (entry.intersectionRatio >= ProjectsComponent.SHOW_RATIO && !el.classList.contains('is-shown')) {
        const viewTop: number = entry.rootBounds?.top ?? 0;
        entering.push({
          el,
          top: entry.boundingClientRect.top,
          left: entry.boundingClientRect.left,
          // Only cards revealed by scrolling up come in from above (not filter or layout changes)
          fromTop: scrollingUp && entry.boundingClientRect.top < viewTop
        });
      }
    }

    // Stagger in reading order; when scrolling up, start from the card nearest the edge it enters from.
    entering.sort((a: EnteringCard, b: EnteringCard) => (a.fromTop ? b.top - a.top : a.top - b.top) || a.left - b.left);

    entering.forEach((card: EnteringCard, index: number) => {
      card.el.style.setProperty('--d', String(Math.min(index, ProjectsComponent.MAX_STAGGER)));
      card.el.classList.toggle('from-top', card.fromTop);
      card.el.classList.add('is-shown');
      card.el.dataset['shownKey'] = card.el.dataset['key'];
    });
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

    const haystack: string = [p.name, p.type, p.shortRole ?? '', p.description, ...p.tech, ...reach]
      .join(' ')
      .toLowerCase();

    return {
      project: p,
      slug: p.name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      reach,
      haystack
    };
  }
}
