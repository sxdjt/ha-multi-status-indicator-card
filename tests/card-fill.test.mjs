import { test, describe, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import { makeCard, makeHass, cleanup } from './helpers/env.mjs';

afterEach(cleanup);

// Guide D7 rows sweep (2026-11-30): with rows set in the Layout tab the card kept its
// content height (7.6px over a 2-row slot, a 248px gap under a 6-row one). It was meant to
// fill the slot since 2026-04, but _render()'s cssText wiped the inline height each time.

const css = (card) => card.querySelector('style').textContent.replace(/\s+/g, ' ');
const rule = (card, selector) => {
  const match = css(card).match(new RegExp(`(?:^| )${selector.replace(/[.]/g, '\\.')} \\{([^}]*)\\}`));
  return match ? match[1].trim() : '';
};
const config = { title: 'Doors', items: [{ entity: 'switch.a' }, { entity: 'switch.b' }] };

describe('the card fills a slot with set rows', () => {
  test('ha-card fills by class, which renders do not wipe', () => {
    const card = makeCard(config, makeHass({ 'switch.a': 'on', 'switch.b': 'off' }));
    const root = card.querySelector('ha-card');
    assert.equal(root.classList.contains('msic-card'), true);
    // _render() still sets the see-through look as inline style
    assert.match(root.getAttribute('style'), /background: none/);
    card.hass = makeHass({ 'switch.a': 'off', 'switch.b': 'off' });
    card.setConfig({ ...config, columns: 2 });
    assert.equal(card.querySelector('ha-card').classList.contains('msic-card'), true, 'still there after renders');
    assert.equal(root.style.height, '', 'no inline height left to be wiped');
    // The host was always stretched
    assert.equal(card.style.height, '100%');
    assert.equal(card.style.display, 'block');
  });

  test('the card, container and grid stretch; a slot too short clips at the card edge', () => {
    const card = makeCard(config, makeHass({ 'switch.a': 'on', 'switch.b': 'off' }));
    assert.equal(rule(card, '.msic-card'), 'height: 100%; box-sizing: border-box; overflow: hidden;');
    assert.match(rule(card, '.msic-container'), /height: 100%; box-sizing: border-box;/);
    assert.match(rule(card, '.msic-grid'), /flex: 1 1 auto;/);
  });

  test('the empty state is inside the filling card too', () => {
    const card = makeCard({ items: [] }, makeHass());
    assert.equal(card.querySelector('ha-card').classList.contains('msic-card'), true);
    assert.equal(card.querySelectorAll('.msic-container').length, 1);
  });
});
