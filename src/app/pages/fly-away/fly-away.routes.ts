import { Routes } from '@angular/router';

import { FlyAwayComponent } from '@pages/fly-away/fly-away';
import { FlyAwayInfoComponent } from '@pages/fly-away/info/fly-away-info';
import { FlyAwayListComponent } from '@pages/fly-away/list/fly-away-list';

/** Routes of the Fly Away tracker, lazy-loaded from app.routes.ts. */
export const FLY_AWAY_ROUTES: Routes = [
  {
    path: '',
    component: FlyAwayComponent,
    children: [
      { path: '', component: FlyAwayListComponent },
      { path: ':id', component: FlyAwayInfoComponent },
      { path: ':id/:section', component: FlyAwayInfoComponent }
    ]
  }
];
