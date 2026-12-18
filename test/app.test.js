const test = require('node:test');
const assert = require('node:assert');

test('express dapat dimuat', () => {
  assert.strictEqual(typeof require('express'), 'function');
});
