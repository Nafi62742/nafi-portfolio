import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

import { WorkstationSimulationBase } from '@pages/workstation/simulation/workstation-simulation.base';

/**
 * Right-hand inspector column: component condition, fan inspector, pressure gauge and quick rig cards.
 */
@Component({
  selector: 'app-ws-simulation-inspector',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './simulation-inspector.html',
  styleUrl: './simulation-inspector.scss'
})
export class SimulationInspectorComponent extends WorkstationSimulationBase {}
