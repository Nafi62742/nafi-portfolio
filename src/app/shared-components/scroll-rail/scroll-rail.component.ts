import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, OnDestroy, inject, signal, ChangeDetectionStrategy } from '@angular/core';

import { ScrollService } from '@services/scroll.service';
import { TranslateService } from '@services/translate.service';

interface ScrollWaypoint {
  id:    string;
  index: string;
  labelKey: string;
}

/**
 * Floating vertical Scroll Journey Rail fixed to the right edge of the viewport.
 * Visualises real-time scroll depth, active section, and clickable section waypoints.
 */
@Component({
    selector: 'app-scroll-rail',
    imports: [CommonModule],
    templateUrl: './scroll-rail.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrl: './scroll-rail.component.scss'
})
export class ScrollRailComponent implements AfterViewInit, OnDestroy {
  private readonly scrollService = inject(ScrollService);
  public readonly t = inject(TranslateService);

  /** Ordered portfolio sections tracked along the vertical rail (excludes Hero at 0%). */
  public readonly waypoints: Array<ScrollWaypoint> = [
    { id: 'about',        index: '01', labelKey: 'nav.about_stack' },
    { id: 'experience',   index: '02', labelKey: 'nav.experience' },
    { id: 'projects',     index: '03', labelKey: 'nav.projects' },
    { id: 'runmate',      index: '04', labelKey: 'nav.runmate' },
    { id: 'publications', index: '05', labelKey: 'nav.publications' },
    { id: 'education',    index: '06', labelKey: 'nav.education' },
    { id: 'contact',      index: '07', labelKey: 'nav.contact' }
  ];

  /** Overall page scroll percentage in [0, 100]. */
  public readonly scrollPct = signal<number>(0);

  /** ID of the currently active section in the viewport. */
  public readonly activeId = signal<string>('');

  /** Index of the currently active section (-1 while in Hero). */
  public readonly activeIndex = signal<number>(-1);

  private scrollListener: (() => void) | null = null;
  private ticking: boolean = false;

  public ngAfterViewInit(): void {
    this.scrollListener = () => {
      if (!this.ticking) {
        this.ticking = true;
        window.requestAnimationFrame(() => {
          this.ticking = false;
          this.updateProgress();
        });
      }
    };

    window.addEventListener('scroll', this.scrollListener, { passive: true });
    this.updateProgress();
  }

  public ngOnDestroy(): void {
    if (this.scrollListener) {
      window.removeEventListener('scroll', this.scrollListener);
    }
  }

  /**
   * Smoothly scrolls to the chosen section ID.
   *
   * @param id - Target section DOM id
   */
  public jumpTo(id: string): void {
    this.scrollService.scrollTo(id);
  }

  private updateProgress(): void {
    const scrollTop: number = window.scrollY || document.documentElement.scrollTop || 0;
    const maxScroll: number = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const pct: number = Math.min(100, Math.max(0, Math.round((scrollTop / maxScroll) * 100)));
    this.scrollPct.set(pct);

    const marker: number = scrollTop + Math.min(280, window.innerHeight * 0.4);
    let currentIdx: number = -1;
    for (let i = 0; i < this.waypoints.length; i++) {
      const el: HTMLElement | null = document.getElementById(this.waypoints[i].id);
      if (el && el.offsetTop <= marker) {
        currentIdx = i;
      }
    }

    this.activeIndex.set(currentIdx);
    this.activeId.set(currentIdx >= 0 ? this.waypoints[currentIdx].id : '');
  }
}
