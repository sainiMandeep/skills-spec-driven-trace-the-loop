import assert from 'node:assert/strict';
import { Given, When, Then } from '@cucumber/cucumber';
import { selectIdCard } from '../../src/id-card-fallback.js';

Given('an active member', function () {
  this.card = { isTermed: false, primaryAvailable: false, fallbackAvailable: false };
});
Given('a termed member', function () {
  this.card = { isTermed: true, primaryAvailable: false, fallbackAvailable: false };
});
Given('primary ID card information is available', function () {
  this.card.primaryAvailable = true;
  this.card.primaryImage = 'synthetic-image';
});
Given('fallback ID card information is available', function () {
  this.card.fallbackAvailable = true;
  this.card.fallbackInfo = { plan: 'Synthetic plan' };
});
Given('the primary ID card is unavailable', function () {
  this.card.primaryAvailable = false;
});
Given('neither primary nor fallback ID card information is available', function () {
  this.card.primaryAvailable = false;
  this.card.fallbackAvailable = false;
});
When('ID card selection runs', function () {
  this.cardSelection = selectIdCard(this.card);
});
Then('the primary image is selected', function () {
  assert.deepEqual(this.cardSelection, { type: 'primary', value: this.card.primaryImage });
});
Then('the fallback information is selected', function () {
  assert.deepEqual(this.cardSelection, { type: 'fallback', value: this.card.fallbackInfo });
});
Then('the existing empty state is selected', function () {
  assert.deepEqual(this.cardSelection, { type: 'existing-empty-state' });
});
Then('selection is deferred to the existing termed-member experience', function () {
  assert.deepEqual(this.cardSelection, { type: 'existing-termed-experience' });
});
