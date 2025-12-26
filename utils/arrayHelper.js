/**
 * Calculate the sum of all numbers in an array
 * @param {number[]} arr - The array of numbers
 * @returns {number} The sum
 */
function sum(arr) {
    if (!Array.isArray(arr) || arr.length === 0) return 0;
    return arr.reduce((acc, curr) => acc + curr, 0);
}

/**
 * Calculate the average value of an array
 * @param {number[]} arr - The array of numbers
 * @returns {number} The average
 */
function average(arr) {
    if (!Array.isArray(arr) || arr.length === 0) return 0;
    return sum(arr) / arr.length;
}

/**
 * Find the maximum value in an array
 * @param {number[]} arr - The array of numbers
 * @returns {number} The maximum value
 */
function max(arr) {
    if (!Array.isArray(arr) || arr.length === 0) return undefined;
    return Math.max(...arr);
}

/**
 * Find the minimum value in an array
 * @param {number[]} arr - The array of numbers
 * @returns {number} The minimum value
 */
function min(arr) {
    if (!Array.isArray(arr) || arr.length === 0) return undefined;
    return Math.min(...arr);
}

module.exports = {
    sum,
    average,
    max,
    min
};
