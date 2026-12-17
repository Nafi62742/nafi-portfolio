import { CommonModule } from "@angular/common";
import { AfterViewInit, Component, ElementRef, inject, OnDestroy, QueryList, signal, ViewChild, ViewChildren, ChangeDetectionStrategy } from "@angular/core";

import { SkillCategory } from "@models/portfolio.models";
import { PortfolioService } from "@services/portfolio.service";
import { ScrollService } from "@services/scroll.service";
import { TranslateService } from "@services/translate.service";

/** Shape of a single stat card in the About section. */
export interface StatCard {
  value: string;
  key: string;
  subKey: string;
  icon: string;
  color: string;
}

/** Shape of a developer quick-fact item. */
export interface QuickFact {
  labelKey: string;
  valueKey: string;
  icon: string;
}

/**
 * About section component displaying bio text, key statistics, and categorized technical skills.
 */
@Component({
    selector: "app-about",
    imports: [CommonModule],
    templateUrl: "./about.html",
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrl: "./about.scss"
})
export class AboutComponent implements AfterViewInit, OnDestroy {
  @ViewChild("skillTabRail", { static: false })
  private readonly skillTabRail?: ElementRef<HTMLElement>;

  @ViewChildren("skillTabBtn")
  private readonly skillTabBtns?: QueryList<ElementRef<HTMLButtonElement>>;

  private readonly portfolio = inject(PortfolioService);
  public readonly t = inject(TranslateService);
  public readonly scroll = inject(ScrollService);

  /** Categorized technical skills merged into the About section. */
  public readonly skillCategories: Array<SkillCategory> = this.portfolio.getSkillCategories();

  /** Currently selected skill category filter key ('all' or a category key). */
  public readonly activeSkillFilter = signal<string>("all");

  /** Sliding underline indicator geometry for the skill filter tabs. */
  public readonly tabSliderLeft = signal<number>(0);
  public readonly tabSliderWidth = signal<number>(0);
  public readonly tabSliderReady = signal<boolean>(false);

  private readonly handleResize = (): void => {
    this.updateSkillSlider();
  };

  /** Accent color mapping per technical domain for the borderless architectural index. */
  private readonly categoryAccents: Record<string, string> = {
    cat_cloud: "#38bdf8",
    cat_backend: "#10b981",
    cat_mobile: "#06b6d4",
    cat_frontend: "#818cf8",
    cat_database: "#f59e0b",
    cat_tools: "#a78bfa",
  };

  public ngAfterViewInit(): void {
    if (typeof window === "undefined") {
      return;
    }
    requestAnimationFrame(() => {
      this.updateSkillSlider();
      requestAnimationFrame(() => this.tabSliderReady.set(true));
    });
    window.addEventListener("resize", this.handleResize, { passive: true });
  }

  public ngOnDestroy(): void {
    if (typeof window !== "undefined") {
      window.removeEventListener("resize", this.handleResize);
    }
  }

  /**
   * Returns the filtered skill categories based on the active tab.
   *
   * @returns Array of visible SkillCategory entries
   */
  public get visibleSkillCategories(): Array<SkillCategory> {
    const filter: string = this.activeSkillFilter();
    if (filter === "all") {
      return this.skillCategories;
    }
    return this.skillCategories.filter((cat: SkillCategory) => cat.key === filter);
  }

  /**
   * Selects a skill domain filter tab and slides the shared underline to it.
   *
   * @param key - Category key or 'all'
   */
  public setSkillFilter(key: string): void {
    this.activeSkillFilter.set(key);
    requestAnimationFrame(() => this.updateSkillSlider());
  }

  private updateSkillSlider(): void {
    const rail: HTMLElement | undefined = this.skillTabRail?.nativeElement;
    const btns: Array<ElementRef<HTMLButtonElement>> = this.skillTabBtns?.toArray() ?? [];
    if (!rail || btns.length === 0) {
      return;
    }

    const activeKey: string = this.activeSkillFilter();
    const target: HTMLButtonElement | undefined = btns
      .map((ref: ElementRef<HTMLButtonElement>) => ref.nativeElement)
      .find((el: HTMLButtonElement) => el.dataset["tabKey"] === activeKey);

    if (!target) {
      return;
    }

    this.tabSliderLeft.set(target.offsetLeft);
    this.tabSliderWidth.set(target.offsetWidth);
  }

  /**
   * Returns the accent hex color assigned to a skill category.
   *
   * @param key - Category key
   * @returns Hex color string
   */
  public getCategoryAccent(key: string): string {
    return this.categoryAccents[key] ?? "#38bdf8";
  }

  /** Compact stat items shown in the editorial metrics strip (Years Experience computed dynamically). */
  public readonly stats: Array<StatCard> = [
    { value: this.computeYearsExperienceLabel(), key: "about.stat_exp", subKey: "about.stat_exp_sub", icon: "fa-briefcase", color: "#6366f1" },
    { value: "15+", key: "about.stat_projects", subKey: "about.stat_projects_sub", icon: "fa-diagram-project", color: "#06b6d4" },
    { value: "3", key: "about.stat_databases", subKey: "about.stat_databases_sub", icon: "fa-flask-vial", color: "#8b5cf6" },
    { value: "5+", key: "about.stat_devops", subKey: "about.stat_devops_sub", icon: "fa-cloud", color: "#10b981" },
  ];

  private computeYearsExperienceLabel(): string {
    const start = new Date(2023, 5, 1); // Jun 2023
    const now = new Date();
    const totalMonths: number = Math.max(
      1,
      (now.getFullYear() - start.getFullYear()) * 12 + (now.getMonth() - start.getMonth()) + 1
    );
    const years: number = Math.max(1, Math.floor(totalMonths / 12));
    return `${years}+`;
  }

  /** Quick overview metadata facts. */
  public readonly quickFacts: Array<QuickFact> = [
    { labelKey: "about.role_label", valueKey: "about.role_val", icon: "fa-laptop-code" },
    { labelKey: "about.location_label", valueKey: "about.location_val", icon: "fa-location-dot" },
    { labelKey: "about.education_label", valueKey: "about.education_val", icon: "fa-graduation-cap" },
    { labelKey: "about.focus_label", valueKey: "about.focus_val", icon: "fa-compass-drafting" },
  ];
}
