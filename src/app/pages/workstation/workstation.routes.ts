import { Routes } from '@angular/router';

import { WorkstationBenchmarksComponent } from '@pages/workstation/benchmarks/workstation-benchmarks';
import { WorkstationPressureComponent } from '@pages/workstation/pressure/workstation-pressure';
import { WorkstationSimulationComponent } from '@pages/workstation/simulation/workstation-simulation';
import { WorkstationSpecsComponent } from '@pages/workstation/specs/workstation-specs';
import { WorkstationComponent } from '@pages/workstation/workstation';

/**
 * Routes of the Workstation lab. They are lazy-loaded from app.routes.ts, so the
 * lab's components and hardware data ship in their own chunk instead of the
 * home page bundle.
 */
export const WORKSTATION_ROUTES: Routes = [
  {
    path: '',
    component: WorkstationComponent,
    children: [
      { path: '', redirectTo: 'simulation', pathMatch: 'full' },
      { path: 'simulation', component: WorkstationSimulationComponent },
      { path: 'specs', component: WorkstationSpecsComponent },
      { path: 'pressure', component: WorkstationPressureComponent },
      { path: 'benchmarks', component: WorkstationBenchmarksComponent }
    ]
  }
];
