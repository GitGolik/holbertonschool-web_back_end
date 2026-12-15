const { expect } = require('chai');
const calculateNumber = require('./2-calcul_chai');

describe('calculateNumber', () => {
  describe('SUM', () => {
    it('should return the sum of two integers', () => {
      expect(calculateNumber('SUM', 1, 3)).to.equal(4);
    });

    it('should round the second number before summing', () => {
      expect(calculateNumber('SUM', 1, 3.7)).to.equal(5);
    });

    it('should round both numbers before summing', () => {
      expect(calculateNumber('SUM', 1.2, 3.7)).to.equal(5);
    });

    it('should round up a .5 value', () => {
      expect(calculateNumber('SUM', 1.4, 4.5)).to.equal(6);
    });

    it('should handle negative numbers', () => {
      expect(calculateNumber('SUM', -1.4, -2.6)).to.equal(-4);
    });
  });

  describe('SUBTRACT', () => {
    it('should subtract b from a', () => {
      expect(calculateNumber('SUBTRACT', 1, 3)).to.equal(-2);
    });

    it('should round both numbers before subtracting', () => {
      expect(calculateNumber('SUBTRACT', 1.4, 4.5)).to.equal(-4);
    });

    it('should return a positive result when a is greater', () => {
      expect(calculateNumber('SUBTRACT', 5.5, 2.4)).to.equal(4);
    });

    it('should handle negative numbers', () => {
      expect(calculateNumber('SUBTRACT', -1.4, -2.6)).to.equal(2);
    });
  });

  describe('DIVIDE', () => {
    it('should divide a by b after rounding', () => {
      expect(calculateNumber('DIVIDE', 1.4, 4.5)).to.equal(0.2);
    });

    it('should return a positive result', () => {
      expect(calculateNumber('DIVIDE', 4.5, 1.4)).to.equal(5);
    });

    it('should return Error when the rounded b is 0', () => {
      expect(calculateNumber('DIVIDE', 1.4, 0)).to.equal('Error');
    });

    it('should return Error when b rounds to 0', () => {
      expect(calculateNumber('DIVIDE', 1.4, 0.4)).to.equal('Error');
    });

    it('should divide normally when b rounds to 1', () => {
      expect(calculateNumber('DIVIDE', 1.4, 0.5)).to.equal(1);
    });
  });
});
