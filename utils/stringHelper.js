/**
 * Capitalizes the first letter of a string
 * @param {string} str - Input string
 * @returns {string} Capitalized string
 */
function capitalize(str) {
    if (!str) return '';
    return str.charAt(0).toUpperCase() + str.slice(1);
}

/**
 * Reverses a string
 * @param {string} str - Input string
 * @returns {string} Reversed string
 */
function reverse(str) {
    if (!str) return '';
    return str.split('').reverse().join('');
}

/**
 * Truncates a string to a specific length and adds '...'
 * @param {string} str - Input string
 * @param {number} length - Maximum length
 * @returns {string} Truncated string
 */
function truncate(str, length) {
    if (!str) return '';
    if (str.length <= length) return str;
    return str.substring(0, length) + '...';
}

/**
 * Counts the number of words in a string
 * @param {string} str - Input string
 * @returns {number} Word count
 */
function countWords(str) {
    if (!str) return 0;
    return str.trim().split(/\s+/).length;
}

/**
 * Converts a string to a URL-friendly slug
 * @param {string} str - Input string
 * @returns {string} Slugified string
 */
function slugify(str) {
    if (!str) return '';
    return str
        .toLowerCase()
        .trim()
        .replace(/[^\w\s-]/g, '') // Remove non-word chars
        .replace(/[\s_-]+/g, '-') // Replace spaces and structure with -
        .replace(/^-+|-+$/g, ''); // Trim - from start/end
}

module.exports = {
    capitalize,
    reverse,
    truncate,
    countWords,
    slugify
};
