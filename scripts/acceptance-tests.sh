#!/usr/bin/env bash
set -euo pipefail

node --input-type=module <<'NODE'
import assert from 'node:assert/strict';

const base = process.env.BASE_URL || 'http://127.0.0.1:3000';
const cases = [
  ['/health', 200, { status: 'ok' }],
  ['/', 200, { name: 'AUY1102-Pipelineparcial3' }],
  ['/compare?a=10&b=5', 200, {
    a: 10, b: 5, isBiggerThan: true, isSmallerThan: false, equalsTo: false
  }],
  ['/compare?a=abc&b=5', 400, { error: 'Expected two finite numbers: a and b' }],
  ['/missing', 404, { error: 'Not found' }]
];

let failed = 0;
for (const [path, status, expected] of cases) {
  try {
    const response = await fetch(new URL(path, base), {
      redirect: 'manual', signal: AbortSignal.timeout(5000)
    });
    assert.equal(response.status, status);
    assert.match(response.headers.get('content-type') || '', /^application\/json(?:;|$)/i);
    assert.deepEqual(await response.json(), expected);
    console.log('PASS GET', path, status, 'JSON OK');
  } catch (error) {
    failed++;
    console.error('FAIL GET', path, 'expected HTTP', status, error.code || error.name);
  }
}
console.log('Passed:', cases.length - failed, 'Failed:', failed);
if (failed) process.exitCode = 1;
NODE
