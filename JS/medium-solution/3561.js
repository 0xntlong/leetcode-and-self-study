/**
3561. Resulting String After Adjacent Removals
    You are given a string s consisting of lowercase English letters.
    You must repeatedly perform the following operation while the string s has at least two consecutive characters:
    Remove the leftmost pair of adjacent characters in the string that are consecutive in the alphabet, in either order (e.g., 'a' and 'b', or 'b' and 'a').
    Shift the remaining characters to the left to fill the gap.
    Return the resulting string after no more operations can be performed.
    Note: Consider the alphabet as circular, thus 'a' and 'z' are consecutive.
    Example :
    Input: s = "abc"
    Output: "c"
    Explanation:
    Remove "ab" from the string, leaving "c" as the remaining string.
    No further operations are possible. Thus, the resulting string after all possible removals is "c".
 */



/**
 * @param {string} s
 * @return {string}
 */
var resultingString = function(s) {
    const stack = [];

    for (const ch of s) {
        const top = stack.length - 1;

        if (top >= 0) {
            const diff = Math.abs(
                stack[top].charCodeAt(0) - ch.charCodeAt(0)
            );

            if (diff === 1 || diff === 25) {
                stack.pop();
                continue;
            }
        }

        stack.push(ch);
    }

    return stack.join('');
};