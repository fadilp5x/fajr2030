import test from 'node:test';
import assert from 'node:assert/strict';
import {
  LANDMARK_SECTIONS,
  clampSlideIndex,
  findMostVisibleSectionIndex,
  formatSlideIndicator,
  getNextSlideIndexFromKey,
} from './presentation';

test('defines all 9 Fajr 2030 landmark sections ending with Thank You finale', () => {
  assert.equal(LANDMARK_SECTIONS.length, 9);
  assert.equal(LANDMARK_SECTIONS[0].id, 'hero');
  assert.equal(LANDMARK_SECTIONS[8].id, 'thank-you');
});

test('formatSlideIndicator pads single digits and clamps out of bounds', () => {
  assert.equal(formatSlideIndicator(0, 9), '01 / 09');
  assert.equal(formatSlideIndicator(8, 9), '09 / 09');
  assert.equal(formatSlideIndicator(-3, 9), '01 / 09');
  assert.equal(formatSlideIndicator(99, 9), '09 / 09');
});

test('keyboard navigation maps ArrowDown, ArrowUp, Space, Shift+Space, Home, and End', () => {
  assert.equal(getNextSlideIndexFromKey('ArrowDown', 2, false, 9), 3);
  assert.equal(getNextSlideIndexFromKey(' ', 2, false, 9), 3);
  assert.equal(getNextSlideIndexFromKey('ArrowUp', 2, false, 9), 1);
  assert.equal(getNextSlideIndexFromKey(' ', 2, true, 9), 1);
  assert.equal(getNextSlideIndexFromKey('ArrowUp', 0, false, 9), 0);
  assert.equal(getNextSlideIndexFromKey('ArrowDown', 8, false, 9), 8);
  assert.equal(getNextSlideIndexFromKey('Home', 5, false, 9), 0);
  assert.equal(getNextSlideIndexFromKey('End', 1, false, 9), 8);
  assert.equal(getNextSlideIndexFromKey('Enter', 2, false, 9), null);
});

test('clampSlideIndex keeps values within valid slide bounds', () => {
  assert.equal(clampSlideIndex(-1, 9), 0);
  assert.equal(clampSlideIndex(4.9, 9), 4);
  assert.equal(clampSlideIndex(12, 9), 8);
  assert.equal(clampSlideIndex(2, 0), 0);
});

test('findMostVisibleSectionIndex picks section spanning viewport focal line', () => {
  const rects = [
    { top: -900, bottom: -100 },
    { top: -100, bottom: 700 },
    { top: 700, bottom: 1500 },
  ];
  assert.equal(findMostVisibleSectionIndex(rects, 900), 1);
  assert.equal(findMostVisibleSectionIndex([], 900), 0);
});
