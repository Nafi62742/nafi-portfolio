import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, ElementRef, inject, OnDestroy, signal, ViewChild, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink } from '@angular/router';

import { Publication } from '@models/portfolio.models';
import { PortfolioService } from '@services/portfolio.service';
import { SupabaseService } from '@services/supabase.service';
import { TranslateService } from '@services/translate.service';

/**
 * Publications section component displaying research and publication cards
 * with Supabase research-interest analytics (section view, DOI click, BibTeX copy).
 */
@Component({
    selector: 'app-publications',
    imports: [CommonModule, RouterLink],
    templateUrl: './publications.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrl: './publications.scss'
})
export class PublicationsComponent implements AfterViewInit, OnDestroy {
  @ViewChild('publicationsRoot', { static: false })
  private readonly publicationsRoot?: ElementRef<HTMLElement>;

  /** All publications loaded from the portfolio service. */
  public readonly publications: Array<Publication>;

  /** Tracks the title of the publication whose BibTeX was just copied. */
  public readonly copiedBibTitle = signal<string | null>(null);

  private readonly portfolio = inject(PortfolioService);
  private readonly supabase = inject(SupabaseService);
  public readonly t = inject(TranslateService);

  private sectionObserver: IntersectionObserver | null = null;

  constructor() {
    this.publications = this.portfolio.getPublications();
  }

  public ngAfterViewInit(): void {
    const el: HTMLElement | undefined = this.publicationsRoot?.nativeElement;
    if (!el || typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const sessionKey = 'nafi_research_viewed';
    if (sessionStorage.getItem(sessionKey)) {
      return;
    }

    this.sectionObserver = new IntersectionObserver(
      (entries: Array<IntersectionObserverEntry>) => {
        if (entries.some((entry: IntersectionObserverEntry) => entry.isIntersecting)) {
          sessionStorage.setItem(sessionKey, '1');
          this.supabase.trackEvent('research_section_view', 'Publications Section');
          this.sectionObserver?.disconnect();
          this.sectionObserver = null;
        }
      },
      { threshold: 0.3 }
    );

    this.sectionObserver.observe(el);
  }

  public ngOnDestroy(): void {
    this.sectionObserver?.disconnect();
  }

  /**
   * Logs when a visitor clicks an external Paper / DOI link.
   */
  public trackPaperClick(pub: Publication): void {
    this.supabase.trackEvent('paper_link_click', pub.title);
  }

  /**
   * Converts a publication title to a URL-safe slug.
   *
   * @param title - The publication title to slugify
   * @returns A lowercase, hyphenated slug string
   */
  public toSlug(title: string): string {
    return title.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  }

  /**
   * Converts a 6-digit hex color string to comma-separated RGB values.
   *
   * @param hex - Hex color string (e.g. '#6366f1')
   * @returns Comma-separated RGB channels (e.g. '99, 102, 241')
   */
  public hexToRgb(hex: string): string {
    const clean = hex.replace('#', '');
    const num = parseInt(clean, 16);
    const r = (num >> 16) & 255;
    const g = (num >> 8) & 255;
    const b = num & 255;
    return `${r}, ${g}, ${b}`;
  }

  /**
   * Identifies the publication type category based on venue description.
   *
   * @param venue - Venue string from publication metadata
   * @returns Clean category badge label
   */
  public getPublicationType(venue: string): string {
    if (venue.toLowerCase().includes('ieee') || venue.toLowerCase().includes('conference')) {
      return this.t.t('publications.type_conference');
    }
    return this.t.t('publications.type_journal');
  }

  /**
   * Updates card-local pointer coordinates (--mx, --my) for the radial hover sheen.
   *
   * @param event - Pointer move event on the publication card
   */
  public onCardMouseMove(event: MouseEvent): void {
    const card: HTMLElement | null = event.currentTarget as HTMLElement | null;
    if (!card) {
      return;
    }
    const rect: DOMRect = card.getBoundingClientRect();
    card.style.setProperty('--mx', `${event.clientX - rect.left}px`);
    card.style.setProperty('--my', `${event.clientY - rect.top}px`);
  }

  /**
   * Copies the BibTeX citation for a publication to the clipboard and logs the event.
   *
   * @param pub - The publication entry to copy BibTeX for
   */
  public copyBibtex(pub: Publication): void {
    if (!pub.bibtex) {
      return;
    }
    navigator.clipboard.writeText(pub.bibtex).then(() => {
      this.copiedBibTitle.set(pub.title);
      this.supabase.trackEvent('bibtex_copy', pub.title);
      setTimeout(() => {
        if (this.copiedBibTitle() === pub.title) {
          this.copiedBibTitle.set(null);
        }
      }, 2000);
    }).catch((err: Error) => {
      console.error('Failed to copy BibTeX:', err);
    });
  }
}
