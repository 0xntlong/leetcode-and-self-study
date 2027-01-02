/*
1796. Second Largest Digit in a String
    Given an alphanumeric string s, return the second largest numerical digit that appears in s, or -1 if it does not exist.
    An alphanumeric string is a string consisting of lowercase English letters and digits.
    Example :
    Input: s = "dfa12321afd"
    Output: 2
    Explanation: The digits that appear in s are [1, 2, 3]. The second largest digit is 2.
*/


/**
 * @param {string} s
 * @return {number}
 */
var secondHighest = function(s) {
    let largest = -1;
    let second = -1;

    for (const ch of s) {
        if (ch >= '0' && ch <= '9') {
            const digit = Number(ch);

            if (digit > largest) {
                second = largest;
                largest = digit;
            }
            else if (digit < largest && digit > second) {
                second = digit;
            }
        }
    }

    return second;
};