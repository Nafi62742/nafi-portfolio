import { CommonModule } from '@angular/common';
import { Component, OnDestroy, OnInit, ChangeDetectionStrategy } from '@angular/core';

import { AboutComponent } from '@pages/about/about';
import { ContactComponent } from '@pages/contact/contact';
import { EducationComponent } from '@pages/education/education';
import { ExperienceComponent } from '@pages/experience/experience';
import { HeroComponent } from '@pages/hero/hero';
import { ProjectsComponent } from '@pages/projects/projects';
import { PublicationsComponent } from '@pages/publications/publications';
import { RunmateComponent } from '@pages/runmate/runmate';
import { ScrollRailComponent } from '@shared-components/scroll-rail/scroll-rail.component';
import { initRevealObserver, initScrollSpotlight, initSectionStageObserver } from '@utils/viewport.util';

/**
 * Root shell component that hosts all portfolio sections on the main page.
 */
@Component({
    selector: 'app-main-portfolio',
    imports: [
        CommonModule,
        ScrollRailComponent,
        HeroComponent,
        AboutComponent,
        ExperienceComponent,
        ProjectsComponent,
        RunmateComponent,
        PublicationsComponent,
        EducationComponent,
        ContactComponent
    ],
    changeDetection: ChangeDetectionStrategy.Eager,
    templateUrl: './main-portfolio.html'
})
export class MainPortfolioComponent implements OnInit, OnDestroy {
  private cleanupSpotlight: (() => void) | null = null;

  /**
   * Angular lifecycle hook — initialises scroll-reveal, section-stage transitions, and scroll spotlights.
   */
  public ngOnInit(): void {
    setTimeout(() => {
      initRevealObserver();
      initSectionStageObserver();
      this.cleanupSpotlight = initScrollSpotlight();
    }, 180);
  }

  public ngOnDestroy(): void {
    if (this.cleanupSpotlight) {
      this.cleanupSpotlight();
    }
  }
}
