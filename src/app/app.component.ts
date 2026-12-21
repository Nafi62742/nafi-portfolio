
import { Component, OnDestroy, OnInit, inject, signal } from '@angular/core';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs/operators';

import { PortfolioService } from '@services/portfolio.service';
import { ScrollService } from '@services/scroll.service';
import { ThemeService } from '@services/theme.service';
import { FooterComponent } from '@shared-components/footer/footer';
import { NavbarComponent } from '@shared-components/navbar/navbar';
import { StarfieldComponent } from '@shared-components/starfield/starfield.component';

/**
 * Root component of the portfolio application.
 * Initialises global services like theme and scroll tracking.
 */
@Component({
    selector: 'app-root',
    imports: [
        RouterOutlet,
        NavbarComponent,
        FooterComponent,
        StarfieldComponent
    ],
    templateUrl: './app.component.html',
    styleUrl: './app.component.scss'
})
export class AppComponent implements OnInit, OnDestroy {
  private readonly router = inject(Router);
  private readonly themeService = inject(ThemeService);
  private readonly scrollService = inject(ScrollService);
  private readonly portfolioService = inject(PortfolioService);

  /**
   * True on the pages that bring their own layout (Workstation and Fly Away).
   * The portfolio navbar, footer and progress bar are hidden there.
   */
  public readonly isIsolatedPage = signal<boolean>(false);

  /** Normalized page reading progress in [0, 1] for the top scroll bar. */
  public readonly scrollProgress = signal<number>(0);

  private scrollListener: (() => void) | null = null;
  private scrollTicking: boolean = false;

  constructor() {
    this.updateIsolatedState(this.router.url);
    this.router.events
      .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
      .subscribe((event) => {
        this.updateIsolatedState(event.urlAfterRedirects || event.url);
      });
  }

  /**
   * Initialises theme and scroll services on component init.
   */
  public ngOnInit(): void {
    this.themeService.init();
    this.scrollService.init();
    void this.portfolioService.hydrateFromSupabase();

    this.scrollListener = () => {
      if (!this.scrollTicking) {
        this.scrollTicking = true;
        window.requestAnimationFrame(() => {
          this.scrollTicking = false;
          const scrollTop: number = window.scrollY || document.documentElement.scrollTop || 0;
          const maxScroll: number = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
          this.scrollProgress.set(Math.min(1, Math.max(0, scrollTop / maxScroll)));
        });
      }
    };
    window.addEventListener('scroll', this.scrollListener, { passive: true });
  }

  public ngOnDestroy(): void {
    if (this.scrollListener) {
      window.removeEventListener('scroll', this.scrollListener);
    }
  }

  /**
   * Updates the isIsolatedPage state based on the current URL.
   *
   * @param url - Current router URL
   */
  private updateIsolatedState(url: string): void {
    const isolatedPaths: Array<string> = ['/workstation', '/pc_config', '/fly-away'];
    this.isIsolatedPage.set(isolatedPaths.some((path: string) => url.includes(path)));
  }
}

