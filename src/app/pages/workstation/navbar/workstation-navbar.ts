import { Component, inject, ChangeDetectionStrategy } from '@angular/core';
import { RouterModule } from '@angular/router';

import { WORKSTATION_I18N, WorkstationI18n } from '../i18n/workstation.i18n';
import { ThemeService } from '@services/theme.service';

/**
 * Dedicated navigation bar for the Workstation module: a link back to the
 * portfolio, the module brand and the theme toggle. Section tabs and the
 * apply/discard controls live once in the page shell, not here.
 */
@Component({
    selector: 'app-workstation-navbar',
    imports: [RouterModule],
    templateUrl: './workstation-navbar.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrl: './workstation-navbar.scss'
})
export class WorkstationNavbarComponent {
  /** i18n translation labels. */
  public readonly labels: WorkstationI18n = WORKSTATION_I18N;

  /** Theme service for light/dark mode toggling. */
  public readonly theme = inject(ThemeService);
}
