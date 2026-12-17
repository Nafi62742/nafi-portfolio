import { AfterViewInit, Component, ElementRef, HostListener, NgZone, OnDestroy, ViewChild, computed, inject, signal, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink } from '@angular/router';

import { RunMateData, RunMateSlide } from '@models/portfolio.models';
import { PortfolioService } from '@services/portfolio.service';
import { TranslateService } from '@services/translate.service';

/** Autoplay interval per slide (ms). Kept in sync with the CSS progress bar. */
const SLIDE_MS: number = 5500;

/**
 * Featured RunMate Club showcase: product intro, the author's role, key metrics,
 * a feature list that doubles as the slide picker (with autoplay progress),
 * a phone mockup with cross-fading screenshots, store links and tech stack.
 *
 * Performance notes:
 * - Autoplay runs only while the section is on screen and never under reduced motion.
 * - Only the active screenshot is in the DOM (one image request at a time).
 * - No blur filters or backdrop-filter outside the fullscreen lightbox.
 */
@Component({
    selector: 'app-runmate',
    imports: [RouterLink],
    templateUrl: './runmate.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrl: './runmate.scss'
})
export class RunmateComponent implements AfterViewInit, OnDestroy {
  @ViewChild('section', { static: true })
  private readonly sectionRef!: ElementRef<HTMLElement>;

  public readonly t = inject(TranslateService);
  private readonly portfolioService = inject(PortfolioService);
  private readonly ngZone = inject(NgZone);

  /** RunMate product data. */
  public readonly runmateData: RunMateData = this.portfolioService.getRunMateData();

  /** True when Nafi Ahmed is listed among the core developers. */
  public readonly isCoreDeveloper: boolean =
    (this.runmateData.coreDevelopers ?? []).some((name: string) => name.includes('Nafi'));

  /** Index of the active slide. */
  public readonly activeSlideIndex = signal<number>(0);

  /** Active slide. */
  public readonly currentSlide = computed<RunMateSlide>(() => this.runmateData.slides[this.activeSlideIndex()]);

  /** Whether autoplay is currently running (drives the progress bar). */
  public readonly playing = signal<boolean>(false);

  /** Increments on every (re)start so the progress bar animation restarts from zero. */
  public readonly cycle = signal<number>(0);

  /** Image shown in the fullscreen lightbox, or null when closed. */
  public readonly activeFullscreenImage = signal<string | null>(null);

  /** Slide duration exposed to the template for the CSS progress animation. */
  public readonly slideMs: number = SLIDE_MS;

  private autoPlayTimer: ReturnType<typeof setInterval> | null = null;
  private observer: IntersectionObserver | null = null;
  private inView: boolean = false;
  private hovering: boolean = false;
  private readonly reducedMotion: boolean =
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  private touchStartX: number = 0;

  /**
   * Closes the lightbox on Escape.
   *
   * @param event - Keyboard event
   */
  @HostListener('window:keydown', ['$event'])
  public handleKeydown(event: KeyboardEvent): void {
    if (this.activeFullscreenImage() !== null && event.key === 'Escape') {
      this.closeFullscreen();
    }
  }

  /**
   * Starts autoplay only while the section is visible.
   */
  public ngAfterViewInit(): void {
    if (typeof IntersectionObserver === 'undefined') {
      this.inView = true;
      this.syncAutoPlay();
      return;
    }
    this.observer = new IntersectionObserver(
      (entries: Array<IntersectionObserverEntry>) => {
        this.inView = entries.some((e: IntersectionObserverEntry) => e.isIntersecting);
        this.ngZone.run(() => this.syncAutoPlay());
      },
      { threshold: 0.25 }
    );
    this.observer.observe(this.sectionRef.nativeElement);
  }

  /**
   * Stops autoplay and the observer.
   */
  public ngOnDestroy(): void {
    this.stopAutoPlay();
    this.observer?.disconnect();
  }

  /**
   * Advances to the next slide.
   */
  public nextSlide(): void {
    const total: number = this.runmateData.slides.length;
    this.activeSlideIndex.update((curr: number) => (curr + 1) % total);
  }

  /**
   * Goes back to the previous slide.
   */
  public prevSlide(): void {
    const total: number = this.runmateData.slides.length;
    this.activeSlideIndex.update((curr: number) => (curr - 1 + total) % total);
  }

  /**
   * Selects a slide and restarts the autoplay timer.
   *
   * @param index - Slide index
   */
  public goToSlide(index: number): void {
    if (index >= 0 && index < this.runmateData.slides.length) {
      this.activeSlideIndex.set(index);
      this.syncAutoPlay();
    }
  }

  /**
   * Pauses autoplay while a mouse is over the showcase (touch taps are ignored,
   * so tapping on mobile never leaves autoplay stuck in a paused state).
   *
   * @param event - Pointer event
   * @param hovering - Whether the pointer entered (true) or left (false)
   */
  public setHover(event: PointerEvent, hovering: boolean): void {
    if (event.pointerType !== 'mouse') {
      return;
    }
    this.hovering = hovering;
    this.syncAutoPlay();
  }

  /**
   * Opens a screenshot in the fullscreen lightbox.
   *
   * @param imageUrl - Image to show
   */
  public openFullscreen(imageUrl: string): void {
    this.activeFullscreenImage.set(imageUrl);
    this.syncAutoPlay();
  }

  /**
   * Closes the fullscreen lightbox.
   */
  public closeFullscreen(): void {
    this.activeFullscreenImage.set(null);
    this.syncAutoPlay();
  }

  /**
   * Closes the lightbox when the backdrop itself is clicked.
   *
   * @param event - Click event
   */
  public onBackdropClick(event: MouseEvent): void {
    if (event.target === event.currentTarget) {
      this.closeFullscreen();
    }
  }

  /**
   * Records the swipe start position.
   *
   * @param event - Touch event
   */
  public onTouchStart(event: TouchEvent): void {
    this.touchStartX = event.touches[0].clientX;
  }

  /**
   * Swipes between slides on horizontal gestures.
   *
   * @param event - Touch event
   */
  public onTouchEnd(event: TouchEvent): void {
    const deltaX: number = event.changedTouches[0].clientX - this.touchStartX;
    if (deltaX > 50) {
      this.prevSlide();
      this.syncAutoPlay();
    } else if (deltaX < -50) {
      this.nextSlide();
      this.syncAutoPlay();
    }
  }

  /**
   * Starts or stops autoplay based on visibility, hover, lightbox and motion preference.
   */
  private syncAutoPlay(): void {
    const shouldPlay: boolean =
      this.inView && !this.hovering && !this.reducedMotion && this.activeFullscreenImage() === null;

    this.stopAutoPlay();
    if (shouldPlay) {
      this.autoPlayTimer = setInterval(() => {
        this.nextSlide();
        this.cycle.update((c: number) => c + 1);
      }, SLIDE_MS);
      this.cycle.update((c: number) => c + 1);
    }
    this.playing.set(shouldPlay);
  }

  /**
   * Clears the autoplay timer.
   */
  private stopAutoPlay(): void {
    if (this.autoPlayTimer) {
      clearInterval(this.autoPlayTimer);
      this.autoPlayTimer = null;
    }
  }
}
