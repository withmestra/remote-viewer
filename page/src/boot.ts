// SPDX-License-Identifier: AGPL-3.0-only
// Evaluated before anything else in the bundle (it is main.ts's first import): the fragment leaves the address and the
// history entry before any other code runs, and is held only in this module's memory, never logged, stored or sent.
import { consumeFragment } from './link.js';
export const fragment: string = consumeFragment(location, history);
export const bootAt: number = performance.now();
