import { Component, OnDestroy, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { RouterLink, RouterOutlet } from '@angular/router';

import { ThemeService } from '@services/theme.service';
import { TranslateService } from '@services/translate.service';

/**
 * Shell of the private application and scholarship tracker: the header and the
 * routed page. AppComponent hides the portfolio navbar and footer here. While
 * it is open, search engines are told not to index the page.
 */
@Component({
    selector: 'app-fly-away',
    imports: [RouterLink, RouterOutlet],
    templateUrl: './fly-away.html',
    styleUrl: './fly-away.scss'
})
export class FlyAwayComponent implements OnDestroy {
  public readonly t = inject(TranslateService);
  public readonly theme = inject(ThemeService);
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);

  private readonly portfolioTitle: string = this.title.getTitle();
  private readonly portfolioRobots: string = this.meta.getTag('name="robots"')?.content ?? 'index, follow';

  constructor() {
    this.title.setTitle(this.t.t('fly_away.title'));
    this.meta.updateTag({ name: 'robots', content: 'noindex, nofollow' });
  }

  public ngOnDestroy(): void {
    this.title.setTitle(this.portfolioTitle);
    this.meta.updateTag({ name: 'robots', content: this.portfolioRobots });
  }
}
