import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, ElementRef, inject, OnDestroy, signal, ViewChild, ChangeDetectionStrategy } from '@angular/core';

import { Experience } from '@models/portfolio.models';
import { PortfolioService } from '@services/portfolio.service';
import { TranslateService } from '@services/translate.service';

/**
 * Grouped company experience entry supporting multiple roles at the same organization.
 */
export interface ExperienceGroup {
  company: string;
  location: string;
  icon: string;
  isCurrent: boolean;
  startDate: string;
  endDate: string | null;
  roles: Array<Experience>;
  combinedTech: Array<string>;
}

/**
 * Experience section component displaying professional work history in reverse-chronological order,
 * grouping roles at the same company with an animated borderless career timeline and dynamic tenure.
 */
@Component({
    selector: 'app-experience',
    imports: [CommonModule],
    templateUrl: './experience.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrl: './experience.scss'
})
export class ExperienceComponent implements AfterViewInit, OnDestroy {
  @ViewChild('experienceRoot', { static: false })
  private readonly experienceRoot?: ElementRef<HTMLElement>;

  /** All experience entries loaded from the portfolio service. */
  public readonly experiences: Array<Experience>;

  /** Experiences grouped by company in reverse-chronological order. */
  public readonly experienceGroups: Array<ExperienceGroup>;

  /** True once the Experience section enters the viewport to animate the timeline spine. */
  public readonly isInView = signal<boolean>(false);

  /** Live total tenure animated counter in months (0 -> actual total months to today). */
  public readonly animatedTotalMonths = signal<number>(0);

  private readonly portfolio: PortfolioService = inject(PortfolioService);
  public readonly t: TranslateService = inject(TranslateService);

  private observer: IntersectionObserver | null = null;
  private rafId: number | null = null;

  constructor() {
    this.experiences = this.portfolio.getExperiences();
    this.experienceGroups = this.buildGroups(this.experiences);
  }

  public ngAfterViewInit(): void {
    const el: HTMLElement | undefined = this.experienceRoot?.nativeElement;
    const targetMonths: number = this.getTotalTenureMonths();
    if (!el || typeof window === 'undefined') {
      this.animatedTotalMonths.set(targetMonths);
      return;
    }

    const prefersReduced: boolean = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      this.isInView.set(true);
      this.animatedTotalMonths.set(targetMonths);
      return;
    }

    this.observer = new IntersectionObserver(
      (entries: Array<IntersectionObserverEntry>) => {
        if (entries.some((e: IntersectionObserverEntry) => e.isIntersecting)) {
          this.isInView.set(true);
          this.animateTenureCount(targetMonths);
          this.observer?.disconnect();
          this.observer = null;
        }
      },
      { threshold: 0.12 }
    );

    this.observer.observe(el);
  }

  public ngOnDestroy(): void {
    this.observer?.disconnect();
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
    }
  }

  /**
   * Formats the animated total tenure counter into human-readable years & months.
   */
  public getAnimatedTotalTenure(): string {
    const months: number = this.animatedTotalMonths() || this.getTotalTenureMonths();
    return this.formatMonths(months);
  }

  private animateTenureCount(targetMonths: number): void {
    const durationMs = 850;
    const startTime: number = performance.now();

    const step = (now: number): void => {
      const t: number = Math.min(1, (now - startTime) / durationMs);
      const eased: number = 1 - Math.pow(1 - t, 3);
      this.animatedTotalMonths.set(Math.max(1, Math.round(eased * targetMonths)));

      if (t < 1) {
        this.rafId = requestAnimationFrame(step);
      } else {
        this.animatedTotalMonths.set(targetMonths);
        this.rafId = null;
      }
    };

    this.rafId = requestAnimationFrame(step);
  }

  /**
   * Groups consecutive roles by company so multi-role tenure is shown in one unified card.
   */
  private buildGroups(items: Array<Experience>): Array<ExperienceGroup> {
    const groups: Array<ExperienceGroup> = [];
    for (const exp of items) {
      const lastGroup: ExperienceGroup | undefined = groups[groups.length - 1];
      if (lastGroup && lastGroup.company === exp.company) {
        lastGroup.roles.push(exp);
        lastGroup.startDate = exp.startDate;
        for (const tech of exp.tech) {
          if (!lastGroup.combinedTech.includes(tech)) {
            lastGroup.combinedTech.push(tech);
          }
        }
      } else {
        groups.push({
          company: exp.company,
          location: exp.location,
          icon: exp.icon,
          isCurrent: exp.endDate === null,
          startDate: exp.startDate,
          endDate: exp.endDate,
          roles: [exp],
          combinedTech: [...exp.tech]
        });
      }
    }
    return groups;
  }

  /**
   * Calculates a formatted duration string between two dates using time as a value.
   *
   * @param startDateStr - Start date in 'MMM YYYY' format (e.g. 'Aug 2023')
   * @param endDateStr - End date in 'MMM YYYY' format, or null for Present
   * @returns Human-readable duration string (e.g. '2 yrs 6 mos', '2 mos')
   */
  public calculateDuration(startDateStr: string, endDateStr: string | null): string {
    const safeMonths: number = this.calculateMonths(startDateStr, endDateStr);
    return this.formatMonths(safeMonths);
  }

  /**
   * Computes the earliest role start date string (e.g. 'Jun 2023').
   */
  public getEarliestStartDate(): string {
    if (this.experiences.length === 0) {
      return 'Jun 2023';
    }
    let earliest: Experience = this.experiences[0];
    for (const exp of this.experiences) {
      if (this.parseMonthYear(exp.startDate) < this.parseMonthYear(earliest.startDate)) {
        earliest = exp;
      }
    }
    return earliest.startDate;
  }

  /**
   * Computes the cumulative professional tenure from the earliest role to today.
   *
   * @returns Cumulative tenure duration string
   */
  public getTotalTenure(): string {
    return this.formatMonths(this.getTotalTenureMonths());
  }

  private getTotalTenureMonths(): number {
    if (this.experiences.length === 0) {
      return 1;
    }
    return this.calculateMonths(this.getEarliestStartDate(), null);
  }

  private calculateMonths(startDateStr: string, endDateStr: string | null): number {
    const start: Date = this.parseMonthYear(startDateStr);
    const end: Date = endDateStr ? this.parseMonthYear(endDateStr) : new Date();
    const totalMonths: number =
      (end.getFullYear() - start.getFullYear()) * 12 + (end.getMonth() - start.getMonth()) + 1;
    return Math.max(1, totalMonths);
  }

  private formatMonths(safeMonths: number): string {
    const years: number = Math.floor(safeMonths / 12);
    const months: number = safeMonths % 12;

    if (years > 0 && months > 0) {
      return `${years} ${years === 1 ? 'year' : 'years'} ${months} ${months === 1 ? 'month' : 'months'}`;
    } else if (years > 0) {
      return `${years} ${years === 1 ? 'year' : 'years'}`;
    }
    return `${safeMonths} ${safeMonths === 1 ? 'month' : 'months'}`;
  }

  /**
   * Parses a 'MMM YYYY' string into a JavaScript Date object.
   *
   * @param str - Date string in 'MMM YYYY' format
   * @returns Parsed Date object
   */
  private parseMonthYear(str: string): Date {
    const monthNames: string[] = [
      'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
      'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
    ];
    const parts: string[] = str.trim().split(' ');
    const monthIdx: number = monthNames.indexOf(parts[0]);
    const year: number = parseInt(parts[1], 10) || new Date().getFullYear();
    return new Date(year, monthIdx >= 0 ? monthIdx : 0, 1);
  }
}
