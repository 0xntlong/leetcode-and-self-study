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



class Solution {
public:
    string resultingString(string s) {
        string stack;

        for (char ch : s) {
            if (!stack.empty() &&
                (abs(stack.back() - ch) == 1 ||
                 abs(stack.back() - ch) == 25)) {
                stack.pop_back();
            } else {
                stack.push_back(ch);
            }
        }

        return stack;
    }
};