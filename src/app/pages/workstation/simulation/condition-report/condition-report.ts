import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

import { WorkstationSimulationBase } from '@pages/workstation/simulation/workstation-simulation.base';

/**
 * Full thermal and airflow condition report for the applied configuration.
 */
@Component({
  selector: 'app-ws-condition-report',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './condition-report.html',
  styleUrl: './condition-report.scss'
})
export class ConditionReportComponent extends WorkstationSimulationBase {}
