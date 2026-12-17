import { CommonModule } from '@angular/common';
import { Component, ChangeDetectionStrategy } from '@angular/core';

import { WorkstationSimulationBase } from '@pages/workstation/simulation/workstation-simulation.base';

/**
 * Blueprint drawing of the dual-chamber / panoramic comparison chassis for the airflow simulation.
 * Rendered on an SVG <g> inside the simulation's chassis <svg>, so it uses an
 * attribute selector; its styles live in src/styles/workstation-chassis.scss.
 */
@Component({
    // eslint-disable-next-line @angular-eslint/component-selector -- SVG children need an attribute selector on <g>
    selector: 'g[appWsChassisDualChamber]',
    imports: [CommonModule],
    changeDetection: ChangeDetectionStrategy.Eager,
    templateUrl: './chassis-dual-chamber.html'
})
export class ChassisDualChamberComponent extends WorkstationSimulationBase {}
