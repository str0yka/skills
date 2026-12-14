const test = require('node:test');
const assert = require('node:assert/strict');
const {canSend} = require('./reminder');
test('short delay', () => assert.equal(canSend(10, 30), false));
