import { CommonModule } from '@angular/common';
import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterModule } from '@angular/router';

import { ChassisDualChamberComponent } from '@pages/workstation/simulation/chassis/chassis-dual-chamber/chassis-dual-chamber';
import { ChassisMatrexx40Component } from '@pages/workstation/simulation/chassis/chassis-matrexx-40/chassis-matrexx-40';
import { ChassisMaxcoolMc5Component } from '@pages/workstation/simulation/chassis/chassis-maxcool-mc5/chassis-maxcool-mc5';
import { ChassisStandardMeshComponent } from '@pages/workstation/simulation/chassis/chassis-standard-mesh/chassis-standard-mesh';
import { ConditionReportComponent } from '@pages/workstation/simulation/condition-report/condition-report';
import { SimulationInspectorComponent } from '@pages/workstation/simulation/simulation-inspector/simulation-inspector';
import { WorkstationSimulationBase } from '@pages/workstation/simulation/workstation-simulation.base';

/**
 * Interactive airflow simulation and aerodynamic analysis studio.
 * Features realistic darkFlash Leo casing dimensions, triple-fan GPU upward airflow simulation,
 * individual top fan intake/exhaust configuration, stage-and-apply workflow,
 * interactive component condition inspection, and dynamic thermal/aerodynamic condition reports.
 */
@Component({
    selector: 'app-workstation-simulation',
    imports: [
        CommonModule,
        RouterModule,
        ChassisStandardMeshComponent,
        ChassisMatrexx40Component,
        ChassisMaxcoolMc5Component,
        ChassisDualChamberComponent,
        SimulationInspectorComponent,
        ConditionReportComponent
    ],
    templateUrl: './workstation-simulation.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrl: './workstation-simulation.scss'
})
export class WorkstationSimulationComponent extends WorkstationSimulationBase {}
