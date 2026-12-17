import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, ElementRef, inject, OnDestroy, signal, ViewChild, ChangeDetectionStrategy } from '@angular/core';

import { Education, Leadership } from '@models/portfolio.models';
import { PortfolioService } from '@services/portfolio.service';
import { TranslateService } from '@services/translate.service';

/**
 * Education section component displaying academic background and leadership roles
 * with scroll-triggered academic timeline and syllabus highlight animations.
 */
@Component({
    selector: 'app-education',
    imports: [CommonModule],
    templateUrl: './education.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrl: './education.scss'
})
export class EducationComponent implements AfterViewInit, OnDestroy {
  @ViewChild('educationRoot', { static: false })
  private readonly educationRoot?: ElementRef<HTMLElement>;

  /** All education entries loaded from the portfolio service. */
  public readonly educations: Array<Education>;

  /** All leadership entries loaded from the portfolio service. */
  public readonly leadership: Array<Leadership>;

  /** True once the section enters the viewport to trigger academic reveal animations. */
  public readonly isInView = signal<boolean>(false);

  /** Animated degree timeline progress percentage (0 -> 100). */
  public readonly timelineProgress = signal<number>(0);

  /** Animated graduation year readout (2018 -> 2023). */
  public readonly animatedEndYear = signal<number>(2018);

  /** Currently highlighted coursework syllabus module index. */
  public readonly activeCourseIndex = signal<number>(0);

  private readonly portfolio = inject(PortfolioService);
  public readonly t = inject(TranslateService);

  private observer: IntersectionObserver | null = null;
  private rafId: number | null = null;
  private cycleTimer: ReturnType<typeof setInterval> | null = null;
  private isHoveringCourse = false;

  constructor() {
    this.educations = this.portfolio.getEducation();
    this.leadership = this.portfolio.getLeadership();
  }

  public ngAfterViewInit(): void {
    const el: HTMLElement | undefined = this.educationRoot?.nativeElement;
    if (!el || typeof window === 'undefined') {
      return;
    }

    const prefersReduced: boolean = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      this.isInView.set(true);
      this.timelineProgress.set(100);
      this.animatedEndYear.set(2023);
      return;
    }

    this.observer = new IntersectionObserver(
      (entries: Array<IntersectionObserverEntry>) => {
        if (entries.some((e: IntersectionObserverEntry) => e.isIntersecting)) {
          this.isInView.set(true);
          this.animateAcademicProgress();
          this.startSyllabusPulse();
          this.observer?.disconnect();
          this.observer = null;
        }
      },
      { threshold: 0.2 }
    );

    this.observer.observe(el);
  }

  public ngOnDestroy(): void {
    this.observer?.disconnect();
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
    }
    if (this.cycleTimer !== null) {
      clearInterval(this.cycleTimer);
    }
  }

  /**
   * Highlights a specific coursework module when hovered or focused.
   */
  public focusCourse(index: number): void {
    this.isHoveringCourse = true;
    this.activeCourseIndex.set(index);
  }

  /**
   * Resumes subtle automatic syllabus spotlighting when pointer leaves.
   */
  public releaseCourse(): void {
    this.isHoveringCourse = false;
  }

  private animateAcademicProgress(): void {
    const durationMs = 950;
    const startYear = 2018;
    const endYear = 2023;
    const startTime: number = performance.now();

    const step = (now: number): void => {
      const elapsed: number = now - startTime;
      const t: number = Math.min(1, elapsed / durationMs);
      const eased: number = 1 - Math.pow(1 - t, 3);

      this.timelineProgress.set(Math.round(eased * 100));
      this.animatedEndYear.set(Math.round(startYear + (endYear - startYear) * eased));

      if (t < 1) {
        this.rafId = requestAnimationFrame(step);
      } else {
        this.rafId = null;
      }
    };

    this.rafId = requestAnimationFrame(step);
  }

  private startSyllabusPulse(): void {
    const courseCount: number = this.educations[0]?.coursework?.length ?? 0;
    if (courseCount <= 1) {
      return;
    }

    this.cycleTimer = setInterval(() => {
      if (!this.isHoveringCourse) {
        this.activeCourseIndex.update((idx: number) => (idx + 1) % courseCount);
      }
    }, 2200);
  }
}
