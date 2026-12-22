/**
3545. Minimum Deletions for At Most K Distinct Characters
    You are given a string s consisting of lowercase English letters, and an integer k.
    Your task is to delete some (possibly none) of the characters in the string so that the number of distinct characters in the resulting string is at most k.
    Return the minimum number of deletions required to achieve this.

    Example :
    Input: s = "abc", k = 2
    Output: 1
    Explanation:
    s has three distinct characters: 'a', 'b' and 'c', each with a frequency of 1.
    Since we can have at most k = 2 distinct characters, remove all occurrences of any one character from the string.
    For example, removing all occurrences of 'c' results in at most k distinct characters. Thus, the answer is 1.
 */



/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
var minDeletion = function(s, k) {
    const freq = new Array(26).fill(0);

    for (const ch of s)
        freq[ch.charCodeAt(0) - 97]++;

    freq.sort((a, b) => a - b);

    let distinct = 0, ans = 0;

    for (const f of freq)
        if (f > 0)
            distinct++;

    for (const f of freq) {
        if (distinct <= k)
            break;

        if (f > 0) {
            ans += f;
            distinct--;
        }
    }

    return ans;
};