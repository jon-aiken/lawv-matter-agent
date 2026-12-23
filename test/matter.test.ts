import { test } from 'node:test';
import { strict as assert } from 'node:assert';
import { matter } from '../src/data/matter';

test('every assertion has a known source and an identified speaker', () => {
  const refs = new Set<string>(matter.documents.map(d => d.ref));
  const names = new Set<string>(matter.people.map(p => p.name));
  for (const assertion of matter.assertions) {
    assert.ok(names.has(assertion.by));
    assert.ok(assertion.sources.length > 0);
    for (const source of assertion.sources) assert.ok(refs.has(source), `Unknown source ${source}`);
  }
});

test('competing delivery accounts remain distinct', () => {
  const claims = matter.assertions.filter(a => a.topic === 'delivery date');
  assert.equal(claims.length, 2);
  assert.notEqual(claims[0].by, claims[1].by);
  assert.ok(claims.every(a => a.status === 'disputed'));
});
