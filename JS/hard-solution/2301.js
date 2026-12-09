/**
2301. Match Substring After Replacement
    You are given two strings s and sub. You are also given a 2D character array mappings where mappings[i] = [oldi, newi] indicates that you may perform the following operation any number of times:
    Replace a character oldi of sub with newi.
    Each character in sub cannot be replaced more than once.
    Return true if it is possible to make sub a substring of s by replacing zero or more characters according to mappings. Otherwise, return false.
    A substring is a contiguous non-empty sequence of characters within a string.
    Example 1:
    Input: s = "fool3e7bar", sub = "leet", mappings = [["e","3"],["t","7"],["t","8"]]
    Output: true
    Explanation: Replace the first 'e' in sub with '3' and 't' in sub with '7'.
    Now sub = "l3e7" is a substring of s, so we return true.
 */


/**
 * @param {string} s
 * @param {string} sub
 * @param {character[][]} mappings
 * @return {boolean}
 */
var matchReplacement = function(s, sub, mappings) {
    const allowed = new Map();

    for (const [old, replacement] of mappings) {
        if (!allowed.has(old)) {
            allowed.set(old, new Set());
        }

        allowed.get(old).add(replacement);
    }

    const n = s.length;
    const m = sub.length;

    for (let start = 0; start <= n - m; start++) {
        let valid = true;

        for (let j = 0; j < m; j++) {
            const c = sub[j];
            const actual = s[start + j];

            if (actual !== c && !allowed.get(c)?.has(actual)) {
                valid = false;
                break;
            }
        }

        if (valid) {
            return true;
        }
    }

    return false;
};