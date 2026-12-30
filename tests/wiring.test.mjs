// Checks on how a few screens are wired (read as text, since they need React Native to run).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = (p) => readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');

test('trial wait: the App Store answer about a free trial has a time limit on every screen that asks', () => {
  const trial = read('src/trial.ts');
  assert.match(trial, /const TRIAL_WAIT_MS = 5000;/);
  assert.match(trial, /export function withTrialWait<T>\(answer: Promise<T>, none: T\): Promise<T> \{\s*return Promise\.race\(/);
  assert.match(read('src/screens/Intro.tsx'), /return withTrialWait\(offerPromise, null\);/);
  assert.match(read('src/screens/Paywall.tsx'), /await withTrialWait\(getTrialEligibleIds\([^;]*\), new Set<string>\(\)\)/);
});

test('going back saves what is still being typed: a photo caption and the company name', () => {
  assert.match(read('src/screens/PhotoView.tsx'), /const goBack = \(\) => \{\s*saveCaption\(\);\s*onBack\(\);\s*\};/);
  assert.match(read('src/screens/Settings.tsx'), /if \(company\.trim\(\) !== data\.company\) data\.saveCompany\(company\);\s*onBack\(\);/);
});

test('punch list: saving an item keeps the place Up and Down gave it', () => {
  assert.match(read('src/screens/Job.tsx'), /position: saved\?\.position \?\? it\.position/);
});
