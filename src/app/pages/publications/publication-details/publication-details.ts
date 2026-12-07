import { CommonModule } from '@angular/common';
import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { Publication } from '@models/portfolio.models';
import { PortfolioService } from '@services/portfolio.service';
import { SupabaseService } from '@services/supabase.service';
import { TranslateService } from '@services/translate.service';
import { AppRoutes } from '@utils/constants';

/**
 * Publication detail page component. Loads a publication by slug from route params
 * and displays its full abstract, BibTeX citation, keywords, and external links.
 */
@Component({
  selector: 'app-publication-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './publication-details.html',
  styleUrl: './publication-details.scss'
})
export class PublicationDetailsComponent implements OnInit {
  /** Signal holding the currently loaded publication, or null if not yet loaded. */
  public readonly publication = signal<Publication | null>(null);

  /** True briefly after the BibTeX citation has been copied to clipboard. */
  public readonly bibtexCopied = signal<boolean>(false);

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
          this.supabase.trackEvent('paper_view', found.title);
          window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
        } else {
          this.router.navigate([AppRoutes.HOME]);
        }
      }
    });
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
