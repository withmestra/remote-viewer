// SPDX-License-Identifier: AGPL-3.0-only
// Test-only: draws a model given in the address (?m=<json>) with the page's real view code, for states a fake host can't produce on
// demand (reconnecting). Never part of dist-page.
import { describe, initial } from '../page/src/state.js';
import { draw } from '../page/src/view.js';
const q = new URLSearchParams(location.search);
const m = { ...initial(), ...JSON.parse(q.get('m') ?? '{}') };
const noop = () => {};
const actions = { end: noop, confirmEnd: noop, keepGoing: noop, cancel: noop, mode: noop, key: noop, clipboard: noop, fullscreen: noop, size: noop, gotIt: noop, stay: noop, licences: noop, back: noop };
const cfg = JSON.parse(await (await fetch('config.json')).text());
draw(describe(m, { product: cfg.product, operator: cfg.operator ?? 'the service' }), m, cfg, actions);
