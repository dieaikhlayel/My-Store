// Main entry point for bootstrapping the Angular app.

// Angular production mode helps remove extra debugging features.
// Only turn this on when building for production.
import { enableProdMode } from '@angular/core';

// Used to bootstrap the Angular application in the browser.
import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';

// Root module of the application.
import { AppModule } from './app/app.module';

// Environment config (dev or prod)
import { environment } from './environments/environment';

// If the app is running in production, enable Angular's production optimizations.
// Doing this improves performance and disables some development-only checks.
if (environment.production) {
  enableProdMode();
}

// Start/boot the Angular application using the root module.
// I’m wrapping this in a catch so if something goes wrong during bootstrap,
// I can see the error in the console instead of the app silently failing.
platformBrowserDynamic()
  .bootstrapModule(AppModule)
  .catch(err => console.error('Bootstrap error:', err));
