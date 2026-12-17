import { CommonModule } from '@angular/common';
import { Component, ChangeDetectionStrategy } from '@angular/core';

import { WorkstationSimulationBase } from '@pages/workstation/simulation/workstation-simulation.base';

/**
 * Blueprint drawing of the DeepCool Matrexx 40 3FS chassis for the airflow simulation.
 * Rendered on an SVG <g> inside the simulation's chassis <svg>, so it uses an
 * attribute selector; its styles live in src/styles/workstation-chassis.scss.
 */
@Component({
    // eslint-disable-next-line @angular-eslint/component-selector -- SVG children need an attribute selector on <g>
    selector: 'g[appWsChassisMatrexx40]',
    imports: [CommonModule],
    changeDetection: ChangeDetectionStrategy.Eager,
    templateUrl: './chassis-matrexx-40.html'
})
export class ChassisMatrexx40Component extends WorkstationSimulationBase {}
