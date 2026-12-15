const assert = require('assert');
const calculateNumber = require('./1-calcul');

describe('calculateNumber', () => {
  describe('SUM', () => {
    it('should return the sum of two integers', () => {
      assert.strictEqual(calculateNumber('SUM', 1, 3), 4);
    });

    it('should round the second number before summing', () => {
      assert.strictEqual(calculateNumber('SUM', 1, 3.7), 5);
    });

    it('should round both numbers before summing', () => {
      assert.strictEqual(calculateNumber('SUM', 1.2, 3.7), 5);
    });

    it('should round up a .5 value', () => {
      assert.strictEqual(calculateNumber('SUM', 1.4, 4.5), 6);
    });

    it('should handle negative numbers', () => {
      assert.strictEqual(calculateNumber('SUM', -1.4, -2.6), -4);
    });
  });

  describe('SUBTRACT', () => {
    it('should subtract b from a', () => {
      assert.strictEqual(calculateNumber('SUBTRACT', 1, 3), -2);
    });

    it('should round both numbers before subtracting', () => {
      assert.strictEqual(calculateNumber('SUBTRACT', 1.4, 4.5), -4);
    });

    it('should return a positive result when a is greater', () => {
      assert.strictEqual(calculateNumber('SUBTRACT', 5.5, 2.4), 4);
    });

    it('should handle negative numbers', () => {
      assert.strictEqual(calculateNumber('SUBTRACT', -1.4, -2.6), 2);
    });
  });

  describe('DIVIDE', () => {
    it('should divide a by b after rounding', () => {
      assert.strictEqual(calculateNumber('DIVIDE', 1.4, 4.5), 0.2);
    });

    it('should return a positive result', () => {
      assert.strictEqual(calculateNumber('DIVIDE', 4.5, 1.4), 5);
    });

    it('should return Error when the rounded b is 0', () => {
      assert.strictEqual(calculateNumber('DIVIDE', 1.4, 0), 'Error');
    });

    it('should return Error when b rounds to 0', () => {
      assert.strictEqual(calculateNumber('DIVIDE', 1.4, 0.4), 'Error');
    });

    it('should divide normally when b rounds to 1', () => {
      assert.strictEqual(calculateNumber('DIVIDE', 1.4, 0.5), 1);
    });
  });
});
