// This file is used by Karma (see karma.conf.js) to set up the Angular testing environment.
// It also automatically finds and loads all the .spec.ts test files in the project.

import 'zone.js/testing';
import { getTestBed } from '@angular/core/testing';
import {
  BrowserDynamicTestingModule,
  platformBrowserDynamicTesting
} from '@angular/platform-browser-dynamic/testing';

// Type definition for Webpack's require.context so TypeScript doesn't complain.
declare const require: {
  context(
    path: string,
    deep?: boolean,
    filter?: RegExp
  ): {
    <T>(id: string): T;
    keys(): string[];
  };
};

// Set up Angular's testing environment before loading any tests.
// This basically tells Angular how to run components/modules in test mode.
getTestBed().initTestEnvironment(
  BrowserDynamicTestingModule,
  platformBrowserDynamicTesting(),
);

// Grab every test file in the project (anything ending in .spec.ts).
const context = require.context('./', true, /\.spec\.ts$/);

// Load each test module so Karma can execute them.
context.keys().forEach(context);
