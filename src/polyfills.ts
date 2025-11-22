/**
 * This file loads the polyfills that Angular needs before the app starts.
 * If I ever need extra browser support or want to include my own polyfills,
 * this is where they would go.
 *
 * I’ve split the file into two parts:
 *   1. Browser polyfills – loaded before ZoneJS and mainly used to support older browsers.
 *   2. Application imports – anything that needs to run after ZoneJS but before the app boots.
 *
 * The current setup assumes “evergreen” browsers (modern browsers that auto-update).
 * That covers the latest versions of Chrome, Edge, Safari, and mobile browsers.
 */

/***************************************************************************************************
 * BROWSER POLYFILLS
 */

/**
 * Zone.js can patch a lot of browser APIs (events, timers, etc.) so Angular’s change detection
 * works correctly. Some of these patches can be turned off if needed.
 *
 * Because these flags must be set *before* ZoneJS loads, Angular recommends creating a separate
 * file (like zone-flags.ts) for any custom flags and importing it before `zone.js`.
 *
 * A few examples of things you could disable:
 *
 *   (window as any).__Zone_disable_requestAnimationFrame = true;   // Disable patching rAF
 *   (window as any).__Zone_disable_on_property = true;             // Disable patching onClick/onChange style props
 *   (window as any).__zone_symbol__UNPATCHED_EVENTS = ['scroll'];  // Skip patching specific events
 *
 * There’s also an IE/Edge-specific flag:
 *
 *   (window as any).__Zone_enable_cross_context_check = true;
 *
 * Most modern apps don’t need these, but it's good to know they're available.
 */

/***************************************************************************************************
 * Zone JS is required for Angular’s change detection system to work.
 * The Angular CLI includes it for me by default.
 */
import 'zone.js'; // Required for Angular


/***************************************************************************************************
 * APPLICATION IMPORTS
 * Any other global-level imports that must run before the main app goes here.
 */
