import { Component, inject, ChangeDetectionStrategy } from '@angular/core';

import { WORKSTATION_I18N, WorkstationI18n } from '../i18n/workstation.i18n';
import { TranslateService } from '@services/translate.service';

/**
 * Dedicated footer for the Workstation module: lab name and sign-off.
 * The active rig is already shown in the page header, so it is not repeated here.
 */
@Component({
    selector: 'app-workstation-footer',
    imports: [],
    templateUrl: './workstation-footer.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrl: './workstation-footer.scss'
})
export class WorkstationFooterComponent {
  /** i18n translation labels. */
  public readonly labels: WorkstationI18n = WORKSTATION_I18N;

  /** Shared portfolio translations (sign-off line). */
  public readonly t = inject(TranslateService);
}
