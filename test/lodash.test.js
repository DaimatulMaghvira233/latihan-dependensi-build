const test = require('node:test');
const assert = require('node:assert');

test('lodash dapat dimuat', () => {
  assert.strictEqual(typeof require('lodash').chunk, 'function');
});
