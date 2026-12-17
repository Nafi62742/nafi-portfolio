import { CommonModule } from '@angular/common';
import { Component, ChangeDetectionStrategy } from '@angular/core';

import { WorkstationSimulationBase } from '@pages/workstation/simulation/workstation-simulation.base';

/**
 * Blueprint drawing of the darkFlash Leo (standard mesh) chassis for the airflow simulation.
 * Rendered on an SVG <g> inside the simulation's chassis <svg>, so it uses an
 * attribute selector; its styles live in src/styles/workstation-chassis.scss.
 */
@Component({
    // eslint-disable-next-line @angular-eslint/component-selector -- SVG children need an attribute selector on <g>
    selector: 'g[appWsChassisStandardMesh]',
    imports: [CommonModule],
    changeDetection: ChangeDetectionStrategy.Eager,
    templateUrl: './chassis-standard-mesh.html'
})
export class ChassisStandardMeshComponent extends WorkstationSimulationBase {}
