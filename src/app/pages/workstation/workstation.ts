import { CommonModule } from '@angular/common';
import { Component, inject, ChangeDetectionStrategy } from '@angular/core';
import { RouterModule } from '@angular/router';

import { WORKSTATION_I18N, WorkstationI18n } from './i18n/workstation.i18n';
import { PcRigPresetId, PcRigProfileConfig } from '@models/workstation.models';
import { WorkstationService } from '@services/workstation.service';

import { WorkstationFooterComponent } from './footer/workstation-footer';
import { WorkstationNavbarComponent } from './navbar/workstation-navbar';

/**
 * Shell component for the workstation showcase.
 * Houses the workstation navbar, the page header (rig picker + section tabs),
 * the single global apply/discard bar for staged changes, the routed subpages,
 * and the workstation footer.
 */
@Component({
    selector: 'app-workstation',
    imports: [
        CommonModule,
        RouterModule,
        WorkstationNavbarComponent,
        WorkstationFooterComponent
    ],
    templateUrl: './workstation.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrl: './workstation.scss'
})
export class WorkstationComponent {
  /** i18n translation labels. */
  public readonly labels: WorkstationI18n = WORKSTATION_I18N;

  /** Workstation service managing aerodynamic simulation and condition logic. */
  public readonly ws: WorkstationService = inject(WorkstationService);

  /** Available PC Rig Presets. */
  public readonly rigPresets: Array<PcRigProfileConfig> = this.ws.getRigPresets();

  /** Currently active rig preset ID. */
  public readonly activeRigId = this.ws.activeRigId;

  /** Active rig profile configuration details. */
  public readonly currentRig = this.ws.currentRigProfile;

  /**
   * Handles dropdown change event for PC rig preset.
   */
  public onRigSelect(event: Event): void {
    const target = event.target as HTMLSelectElement;
    if (target?.value) {
      this.ws.selectRigPreset(target.value as PcRigPresetId);
    }
  }

  /**
   * Applies all pending configuration changes globally.
   */
  public applyAllPendingChanges(): void {
    this.ws.applyAllPendingChanges();
  }

  /**
   * Discards all pending configuration changes.
   */
  public discardPendingChanges(): void {
    this.ws.discardPendingChanges();
  }
}
