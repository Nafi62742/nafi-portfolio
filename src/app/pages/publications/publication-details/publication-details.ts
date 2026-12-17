import { CommonModule } from '@angular/common';
import { Component, ElementRef, HostListener, OnDestroy, OnInit, ViewChild, inject, signal, ChangeDetectionStrategy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { Publication, PublicationFigure } from '@models/portfolio.models';
import { PortfolioService } from '@services/portfolio.service';
import { SupabaseService } from '@services/supabase.service';
import { TranslateService } from '@services/translate.service';
import { AppRoutes } from '@utils/constants';

/** Content blocks in the left column, numbered in reading order. */
type DetailSection = 'overview' | 'figures' | 'bibtex';

/**
 * Publication detail page component. Loads a publication by slug from route params
 * and displays its full abstract, figures, BibTeX citation, keywords, and external links.
 */
@Component({
    selector: 'app-publication-details',
    imports: [CommonModule],
    templateUrl: './publication-details.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrl: './publication-details.scss'
})
export class PublicationDetailsComponent implements OnInit, OnDestroy {
  /** Signal holding the currently loaded publication, or null if not yet loaded. */
  public readonly publication = signal<Publication | null>(null);

  /** True briefly after the BibTeX citation has been copied to clipboard. */
  public readonly bibtexCopied = signal<boolean>(false);

  /** Index of the figure open in the viewer, or null when the viewer is closed. */
  public readonly activeFigure = signal<number | null>(null);

  @ViewChild('figureCloseBtn') private figureCloseBtn?: ElementRef<HTMLButtonElement>;

  /** Element that opened the viewer, so focus can return to it on close. */
  private figureTrigger: HTMLElement | null = null;

  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly portfolioService = inject(PortfolioService);
  private readonly supabase = inject(SupabaseService);
  public readonly t = inject(TranslateService);

  /**
   * Angular lifecycle hook — loads the publication matching the route slug.
   * Redirects to home if the slug does not match any publication.
   */
  public ngOnInit(): void {
    this.route.paramMap.subscribe((params) => {
      const slug: string | null = params.get('id');
      if (slug) {
        const found: Publication | undefined = this.portfolioService.getPublicationBySlug(slug);
        if (found) {
          this.publication.set(found);
          this.bibtexCopied.set(false);
          this.closeFigure(false);
          this.supabase.trackEvent('paper_view', found.title);
          window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
        } else {
          this.router.navigate([AppRoutes.HOME]);
        }
      }
    });
  }

  /** Releases the scroll lock if the page is left with the viewer open. */
  public ngOnDestroy(): void {
    document.body.style.overflow = '';
  }

  /**
   * Keyboard support for the figure viewer: Escape closes, arrows step through figures.
   *
   * @param event - The keyboard event
   */
  @HostListener('window:keydown', ['$event'])
  public onKeydown(event: KeyboardEvent): void {
    if (this.activeFigure() === null) {
      return;
    }
    if (event.key === 'Escape') {
      this.closeFigure();
    } else if (event.key === 'ArrowRight') {
      this.stepFigure(1);
    } else if (event.key === 'ArrowLeft') {
      this.stepFigure(-1);
    }
  }

  /**
   * Returns the two-digit number of a left-column section, skipping sections the paper lacks.
   *
   * @param p - The publication being shown
   * @param section - The section to number
   * @returns The section number, e.g. '03'
   */
  public sectionNumber(p: Publication, section: DetailSection): string {
    const present: Array<DetailSection> = [];
    if (p.longDescription) {
      present.push('overview');
    }
    if (p.figures?.length) {
      present.push('figures');
    }
    if (p.bibtex) {
      present.push('bibtex');
    }
    return String(present.indexOf(section) + 2).padStart(2, '0');
  }

  /**
   * Opens the figure viewer at the given figure.
   *
   * @param index - Index of the figure to show
   * @param trigger - The element that was activated, for focus return
   */
  public openFigure(index: number, trigger: HTMLElement): void {
    this.figureTrigger = trigger;
    this.activeFigure.set(index);
    document.body.style.overflow = 'hidden';
    setTimeout(() => this.figureCloseBtn?.nativeElement.focus());
  }

  /**
   * Closes the figure viewer.
   *
   * @param restoreFocus - Whether to move focus back to the figure that opened it
   */
  public closeFigure(restoreFocus: boolean = true): void {
    if (this.activeFigure() === null) {
      return;
    }
    this.activeFigure.set(null);
    document.body.style.overflow = '';
    if (restoreFocus) {
      this.figureTrigger?.focus();
    }
    this.figureTrigger = null;
  }

  /**
   * Moves the viewer to the previous or next figure, wrapping around.
   *
   * @param direction - -1 for previous, 1 for next
   */
  public stepFigure(direction: number): void {
    const figures: Array<PublicationFigure> = this.publication()?.figures ?? [];
    const current: number | null = this.activeFigure();
    if (current === null || figures.length < 2) {
      return;
    }
    this.activeFigure.set((current + direction + figures.length) % figures.length);
  }

  /**
   * Closes the viewer when the dark backdrop itself (not its content) is clicked.
   *
   * @param event - The click event
   */
  public onFigureBackdrop(event: MouseEvent): void {
    if (event.target === event.currentTarget) {
      this.closeFigure();
    }
  }

  /**
   * Navigates back to the publications section.
   */
  public goBack(): void {
    this.router.navigate(['/' + AppRoutes.PUBLICATIONS]);
  }

  /**
   * Returns a clean venue type label (IEEE Conference Paper vs Journal Article).
   */
  public getPublicationType(venue: string): string {
    if (venue.toLowerCase().includes('ieee') || venue.toLowerCase().includes('conference')) {
      return this.t.t('publications.type_conference');
    }
    return this.t.t('publications.type_journal');
  }

  /**
   * Logs when a visitor clicks through to the external published paper / DOI.
   */
  public trackPaperClick(pub: Publication): void {
    this.supabase.trackEvent('paper_link_click', pub.title);
  }

  /**
   * Copies the publication's BibTeX citation to clipboard and logs analytics.
   */
  public copyBibtex(pub: Publication): void {
    if (!pub.bibtex) {
      return;
    }
    navigator.clipboard.writeText(pub.bibtex).then(() => {
      this.bibtexCopied.set(true);
      this.supabase.trackEvent('bibtex_copy', pub.title);
      setTimeout(() => this.bibtexCopied.set(false), 2200);
    }).catch((err: Error) => {
      console.error('Failed to copy BibTeX:', err);
    });
  }

  /**
   * Converts a hex colour string to a comma-separated RGB value string.
   *
   * @param hex - A hex colour string (e.g. '#1a2b3c')
   * @returns A comma-separated RGB string (e.g. '26, 43, 60')
   */
  public hexToRgb(hex: string): string {
    const r: number = parseInt(hex.slice(1, 3), 16);
    const g: number = parseInt(hex.slice(3, 5), 16);
    const b: number = parseInt(hex.slice(5, 7), 16);
    return `${r}, ${g}, ${b}`;
  }
}
