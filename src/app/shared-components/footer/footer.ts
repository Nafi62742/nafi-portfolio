import { Component, inject, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink } from '@angular/router';

import { TranslateService } from '@services/translate.service';

/**
 * Site footer: a single slim row with the copyright notice and icon links
 * (GitHub, LinkedIn, résumé, Workstation Lab, back to top).
 */
@Component({
    selector: 'app-footer',
    imports: [RouterLink],
    templateUrl: './footer.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrl: './footer.scss'
})
export class FooterComponent {
  public readonly t = inject(TranslateService);

  /** Profile link for GitHub. */
  public readonly githubUrl: string = 'https://github.com/Nafi62742';

  /** Profile link for LinkedIn. */
  public readonly linkedinUrl: string = 'https://linkedin.com/in/racer007';

  /** Downloadable résumé (same file the navbar links to). */
  public readonly resumeUrl: string = 'assets/PDF/Nafi_Ahmed_Resume.pdf';

  /**
   * Smoothly scrolls back to the top of the page.
   */
  public backToTop(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
