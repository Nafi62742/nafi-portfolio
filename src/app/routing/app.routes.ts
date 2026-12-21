import { Routes } from '@angular/router';

import { MainPortfolioComponent } from '@pages/main-portfolio/main-portfolio';
import { AppRoutes } from '@utils/constants';

/**
 * The home page loads eagerly. The detail pages, the Workstation lab and the
 * Fly Away tracker are lazy-loaded, so a first visit downloads only what the home page needs.
 */
export const routes: Routes = [
  { path: AppRoutes.HOME, component: MainPortfolioComponent },
  {
    path: AppRoutes.PROJECT_DETAILS,
    loadComponent: () =>
      import('@pages/projects/project-details/project-details').then(m => m.ProjectDetailsComponent)
  },
  {
    path: AppRoutes.PUBLICATION_DETAILS,
    loadComponent: () =>
      import('@pages/publications/publication-details/publication-details').then(m => m.PublicationDetailsComponent)
  },
  {
    path: AppRoutes.WORKSTATION,
    loadChildren: () => import('@pages/workstation/workstation.routes').then(m => m.WORKSTATION_ROUTES)
  },
  {
    path: AppRoutes.FLY_AWAY,
    loadChildren: () => import('@pages/fly-away/fly-away.routes').then(m => m.FLY_AWAY_ROUTES)
  },
  { path: 'pc_config', redirectTo: AppRoutes.WORKSTATION },
  { path: '**', redirectTo: AppRoutes.HOME }
];
