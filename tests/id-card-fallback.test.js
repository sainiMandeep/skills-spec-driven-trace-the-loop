import test from 'node:test';
import assert from 'node:assert/strict';
import { selectIdCard } from '../src/id-card-fallback.js';

test('primary image takes priority when both cards are available', () => {
  const image = 'synthetic-image';
  const result = selectIdCard({
    isTermed: false, primaryAvailable: true, primaryImage: image,
    fallbackAvailable: true, fallbackInfo: { plan: 'Synthetic plan' }
  });
  assert.deepEqual(result, { type: 'primary', value: image });
});

test('fallback information is selected only when the primary is unavailable', () => {
  const info = { plan: 'Synthetic plan' };
  assert.deepEqual(selectIdCard({
    isTermed: false, primaryAvailable: false, fallbackAvailable: true, fallbackInfo: info
  }), { type: 'fallback', value: info });
});

test('neither available card selects the existing empty state', () => {
  assert.deepEqual(selectIdCard({
    isTermed: false, primaryAvailable: false, fallbackAvailable: false
  }), { type: 'existing-empty-state' });
});

test('termed members are deferred to the existing experience regardless of card availability', () => {
  for (const primaryAvailable of [false, true]) {
    for (const fallbackAvailable of [false, true]) {
      assert.deepEqual(selectIdCard({ isTermed: true, primaryAvailable, fallbackAvailable }),
        { type: 'existing-termed-experience' });
    }
  }
});

test('invalid flags and missing selected data are rejected', () => {
  for (const input of [
    { isTermed: 'yes' },
    { isTermed: false, primaryAvailable: false },
    { isTermed: false, primaryAvailable: true, fallbackAvailable: false },
    { isTermed: false, primaryAvailable: false, fallbackAvailable: true }
  ]) assert.throws(() => selectIdCard(input), TypeError);
});
