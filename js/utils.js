
export function findMaxValueInArray(array) {
  if (!Array.isArray(array)) throw new TypeError('Expected an array');
  if (array.length === 0) return null;

  let max = -Infinity;
  for (const v of array) {
    if (typeof v !== 'number' || !Number.isFinite(v)) {
      throw new TypeError('Array must contain only finite numbers');
    }
    if (v > max) max = v;
  }
  return max;
}

export function findMinValueInArray(array) {
  if (!Array.isArray(array)) throw new TypeError('Expected an array');
  if (array.length === 0) return null;

  let min = Infinity;
  for (const v of array) {
    if (typeof v !== 'number' || !Number.isFinite(v)) {
      throw new TypeError('Array must contain only finite numbers');
    }
    if (v < min) min = v;
  }
  return min;
}

export function findAverageValueInArray(array) {
  if (!Array.isArray(array)) throw new TypeError('Expected an array');
  if (array.length === 0) return null;

  let sum = 0;
  for (const v of array) {
    if (typeof v !== 'number' || !Number.isFinite(v)) {
      throw new TypeError('Array must contain only finite numbers');
    }
    sum += v;
  }
  return sum / array.length;
}
