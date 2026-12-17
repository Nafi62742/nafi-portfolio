import { CommonModule } from '@angular/common';
import { Component, ChangeDetectionStrategy } from '@angular/core';

import { WorkstationSimulationBase } from '@pages/workstation/simulation/workstation-simulation.base';

/**
 * Full thermal and airflow condition report for the applied configuration.
 */
@Component({
    selector: 'app-ws-condition-report',
    imports: [CommonModule],
    templateUrl: './condition-report.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrl: './condition-report.scss'
})
export class ConditionReportComponent extends WorkstationSimulationBase {}
