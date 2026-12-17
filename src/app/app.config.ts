import { provideHttpClient, withXhr } from '@angular/common/http';
import { ApplicationConfig, provideZonelessChangeDetection } from '@angular/core';
import { provideAnimations } from '@angular/platform-browser/animations';
import { provideRouter, withRouterConfig } from '@angular/router';

import { routes } from '@routing/app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    // No Zone.js: views update when a signal they read changes, or on template events.
    provideZonelessChangeDetection(),
    provideRouter(
      routes,
      withRouterConfig({ onSameUrlNavigation: 'reload' })
    ),
    provideAnimations(),
    provideHttpClient(withXhr())
  ]
};
