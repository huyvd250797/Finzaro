import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(p,'utf8');
test('global acknowledgement is mounted and does not intercept clicks',()=>{
 const code=read('components/interaction-feedback.tsx');
 assert.match(read('app/layout.tsx'),/<InteractionFeedback \/>/);
 assert.match(code,/setAttribute\("data-fin-pressed", "true"\)/);
 assert.match(code,/setTimeout\(clear, 180\)/);
 assert.doesNotMatch(code,/preventDefault|stopPropagation/);
 assert.match(code,/aria-disabled/);
});
test('pending navigation has immediate feedback and cleanup',()=>{
 const code=read('components/navigation-progress.tsx');
 assert.match(code,/anchor.setAttribute\("data-fin-nav-pending", "true"\)/);
 assert.match(code,/removeAttribute\("data-fin-nav-pending"\)/);
 assert.match(code,/popstate/);
 assert.match(code,/12000/);
 assert.match(read('app/globals.css'),/\[data-fin-nav-pending="true"\]/);
});
