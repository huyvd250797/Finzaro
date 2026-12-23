import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const css=readFileSync('app/globals.css','utf8');
const clean=css.split('/* V4.6.21 — clean press feedback')[1];
test('global press and pending feedback add no decorative frame',()=>{
 assert.ok(clean);
 assert.doesNotMatch(clean,/\b(?:outline(?:-offset)?|box-shadow|border(?:-color|-width)?)\s*:/);
 assert.match(clean,/brightness\(/);
 assert.match(clean,/scale: \.96/);
 assert.match(clean,/data-fin-nav-pending/);
});
test('keyboard focus and reduced motion remain supported',()=>{
 assert.match(css,/:focus-visible\s*\{[^}]*outline:/);
 assert.match(clean,/prefers-reduced-motion: reduce/);
 assert.match(clean,/animation: none !important/);
});
