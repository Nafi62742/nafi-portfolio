import { CommonModule } from '@angular/common';
import { Component, HostListener, OnDestroy, OnInit, inject, signal, ChangeDetectionStrategy } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { ActivatedRoute, Router } from '@angular/router';

import { Project, RunMateData, RunMateFeature } from '@models/portfolio.models';
import { PortfolioService } from '@services/portfolio.service';
import { TranslateService } from '@services/translate.service';
import { AppRoutes } from '@utils/constants';

/**
 * Project detail page component. Loads a project by slug from route params
 * and displays its full details including an auto-sliding screenshot showcase,
 * interactive lightbox, architecture breakdown, and embedded YouTube video.
 */
@Component({
    selector: 'app-project-details',
    imports: [CommonModule],
    templateUrl: './project-details.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrl: './project-details.scss'
})
export class ProjectDetailsComponent implements OnInit, OnDestroy {
  /** Signal holding the currently loaded project, or null if not yet loaded. */
  public readonly project = signal<Project | null>(null);

  /** Signal holding the sanitized YouTube embed URL, or null if no video. */
  public readonly safeYoutubeUrl = signal<SafeResourceUrl | null>(null);

  /** Signal holding the currently active image index in the lightbox modal, or null when closed. */
  public readonly selectedImageIndex = signal<number | null>(null);

  /** Signal holding the currently displayed slide index in the inline screenshot slider. */
  public readonly activeSlideIndex = signal<number>(0);

  /** Signal tracking the selected feature tab when viewing RunMate Club. */
  public readonly activeFeatureTab = signal<'runners' | 'races' | 'organizers' | 'tech'>('runners');

  /** RunMate feature dataset for the RunMate Club detail page. */
  public readonly runmateData: RunMateData;

  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly portfolioService = inject(PortfolioService);
  private readonly sanitizer = inject(DomSanitizer);
  public readonly t = inject(TranslateService);

  private autoSlideTimer: ReturnType<typeof setInterval> | null = null;
  private isSliderPaused = false;

  constructor() {
    this.runmateData = this.portfolioService.getRunMateData();
  }

  /**
   * Switches the active RunMate feature category tab.
   */
  public setFeatureTab(tab: 'runners' | 'races' | 'organizers' | 'tech'): void {
    this.activeFeatureTab.set(tab);
  }

  /**
   * Returns the filtered RunMate features matching the active tab.
   */
  public get filteredRunmateFeatures(): Array<RunMateFeature> {
    return this.runmateData.features.filter(
      (f: RunMateFeature) => f.category === this.activeFeatureTab()
    );
  }

  /**
   * Global keyboard listener to handle modal escape and arrow key navigation.
   *
   * @param event - Keyboard event
   */
  @HostListener('window:keydown', ['$event'])
  public handleKeydown(event: KeyboardEvent): void {
    if (this.selectedImageIndex() !== null) {
      if (event.key === 'Escape') {
        this.closeLightbox();
      } else if (event.key === 'ArrowRight') {
        this.nextLightboxImage();
      } else if (event.key === 'ArrowLeft') {
        this.prevLightboxImage();
      }
      return;
    }

    const screenshots: Array<string> | undefined = this.project()?.screenshots;
    if (screenshots && screenshots.length > 1) {
      if (event.key === 'ArrowRight') {
        this.nextSlide();
      } else if (event.key === 'ArrowLeft') {
        this.prevSlide();
      }
    }
  }

  /**
   * Advances the inline screenshot slider to the next slide.
   */
  public nextSlide(): void {
    const len: number = this.project()?.screenshots?.length ?? 0;
    if (len > 1) {
      this.activeSlideIndex.update((i: number) => (i + 1) % len);
    }
  }

  /**
   * Moves the inline screenshot slider to the previous slide.
   */
  public prevSlide(): void {
    const len: number = this.project()?.screenshots?.length ?? 0;
    if (len > 1) {
      this.activeSlideIndex.update((i: number) => (i - 1 + len) % len);
    }
  }

  /**
   * Jumps the inline screenshot slider to a specific index.
   */
  public goToSlide(index: number): void {
    this.activeSlideIndex.set(index);
  }

  /**
   * Pauses auto-sliding while the user hovers or interacts with the slider.
   */
  public pauseAutoSlide(): void {
    this.isSliderPaused = true;
  }

  /**
   * Resumes auto-sliding when the pointer leaves the slider.
   */
  public resumeAutoSlide(): void {
    this.isSliderPaused = false;
  }

  public ngOnDestroy(): void {
    this.stopAutoSlide();
  }

  private startAutoSlide(): void {
    this.stopAutoSlide();
    const len: number = this.project()?.screenshots?.length ?? 0;
    if (len <= 1 || typeof window === 'undefined') {
      return;
    }
    this.autoSlideTimer = setInterval(() => {
      if (!this.isSliderPaused && this.selectedImageIndex() === null) {
        this.nextSlide();
      }
    }, 3500);
  }

  private stopAutoSlide(): void {
    if (this.autoSlideTimer !== null) {
      clearInterval(this.autoSlideTimer);
      this.autoSlideTimer = null;
    }
  }

  /**
   * Angular lifecycle hook — loads the project matching the route slug.
   * Redirects to home if the slug does not match any project.
   */
  public ngOnInit(): void {
    this.route.paramMap.subscribe((params) => {
      const slug: string | null = params.get('id');
      if (slug) {
        const foundProject: Project | undefined = this.portfolioService.getProjectBySlug(slug);
        if (foundProject) {
          this.project.set(foundProject);
          this.activeSlideIndex.set(0);
          this.startAutoSlide();
          if (foundProject.youtube) {
            const safeUrl: SafeResourceUrl | undefined = this.getSafeYoutubeUrl(foundProject.youtube);
            if (safeUrl) {
              this.safeYoutubeUrl.set(safeUrl);
            }
          } else {
            this.safeYoutubeUrl.set(null);
          }
          window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
        } else {
          this.router.navigate([AppRoutes.HOME]);
        }
      }
    });
  }

  /**
   * Opens the full-resolution screenshot lightbox at a given image index.
   *
   * @param index - Target screenshot index
   */
  public openLightbox(index: number): void {
    this.selectedImageIndex.set(index);
  }

  /**
   * Closes the active screenshot lightbox.
   */
  public closeLightbox(): void {
    this.selectedImageIndex.set(null);
  }

  /**
   * Closes the screenshot lightbox when clicking the backdrop overlay.
   *
   * @param event - Mouse event from the backdrop
   */
  public onBackdropClick(event: MouseEvent): void {
    if (event.target === event.currentTarget) {
      this.closeLightbox();
    }
  }

  /**
   * Navigates to the next screenshot inside the lightbox.
   */
  public nextLightboxImage(): void {
    const p: Project | null = this.project();
    const curr: number | null = this.selectedImageIndex();
    if (p && p.screenshots && curr !== null) {
      const nextIndex: number = (curr + 1) % p.screenshots.length;
      this.selectedImageIndex.set(nextIndex);
    }
  }

  /**
   * Navigates to the previous screenshot inside the lightbox.
   */
  public prevLightboxImage(): void {
    const p: Project | null = this.project();
    const curr: number | null = this.selectedImageIndex();
    if (p && p.screenshots && curr !== null) {
      const prevIndex: number = (curr - 1 + p.screenshots.length) % p.screenshots.length;
      this.selectedImageIndex.set(prevIndex);
    }
  }

  /**
   * Extracts the YouTube video ID from a URL and returns a sanitized embed URL.
   *
   * @param url - A YouTube video URL in any common format
   * @returns A sanitized SafeResourceUrl for embedding, or undefined if the URL is invalid
   */
  public getSafeYoutubeUrl(url: string): SafeResourceUrl | undefined {
    const regExp: RegExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
    const match: RegExpMatchArray | null = url.match(regExp);
    if (match && match[2].length === 11) {
      const videoId: string = match[2];
      return this.sanitizer.bypassSecurityTrustResourceUrl(`https://www.youtube.com/embed/${videoId}`);
    }
    return undefined;
  }

  /**
   * Navigates back to the projects list page.
   */
  public goBack(): void {
    this.router.navigate(['/' + AppRoutes.PROJECTS]);
  }

  /**
   * Converts a hex colour string to a comma-separated RGB value string.
   *
   * @param hex - A hex colour string (e.g. '#1a2b3c')
   * @returns A comma-separated RGB string (e.g. '26, 43, 60')
   */
  public hexToRgb(hex: string): string {
    const cleanHex: string = hex.replace('#', '');
    const r: number = parseInt(cleanHex.slice(0, 2), 16) || 6;
    const g: number = parseInt(cleanHex.slice(2, 4), 16) || 182;
    const b: number = parseInt(cleanHex.slice(4, 6), 16) || 212;
    return `${r}, ${g}, ${b}`;
  }
}

