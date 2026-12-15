const assert = require('assert');
const calculateNumber = require('./0-calcul');

describe('calculateNumber', () => {
  it('should return the sum of two integers', () => {
    assert.strictEqual(calculateNumber(1, 3), 4);
  });

  it('should round the second number before summing', () => {
    assert.strictEqual(calculateNumber(1, 3.7), 5);
  });

  it('should round both numbers before summing', () => {
    assert.strictEqual(calculateNumber(1.2, 3.7), 5);
  });

  it('should round up a .5 value', () => {
    assert.strictEqual(calculateNumber(1.5, 3.7), 6);
  });

  it('should handle negative numbers', () => {
    assert.strictEqual(calculateNumber(-1.4, -2.6), -4);
  });

  it('should round negative .5 values correctly', () => {
    assert.strictEqual(calculateNumber(-1.5, 0), -1);
  });

  it('should return 0 when both numbers round to 0', () => {
    assert.strictEqual(calculateNumber(0.4, 0.4), 0);
  });

  it('should round up values at exactly .5', () => {
    assert.strictEqual(calculateNumber(0.5, 0.5), 2);
  });

  it('should handle values just below .5', () => {
    assert.strictEqual(calculateNumber(0.4, 0.6), 1);
  });
});
