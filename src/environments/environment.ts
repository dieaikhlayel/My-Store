// This is the development environment configuration.
// During a production build, Angular will automatically swap this file with `environment.prod.ts`
// based on the `fileReplacements` array in angular.json.
// That way, I can keep dev and prod settings separate.

export const environment = {
  production: false
};

/*
 * While working in development mode, I can import the following to get
 * more detailed stack traces for errors that happen inside Angular zones.
 * This helps me debug issues with change detection or async tasks.
 *
 * I should **not** include this in production because it slows down error handling.
 */
// import 'zone.js/plugins/zone-error';  // Only useful for dev/debugging
