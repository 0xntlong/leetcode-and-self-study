/**
3884. First Matching Character From Both Ends
    You are given a string s of length n consisting of lowercase English letters.
    Return the smallest index i such that s[i] == s[n - i - 1].
    If no such index exists, return -1.

    Example :
    Input: s = "abcacbd"
    Output: 1
    Explanation:
    At index i = 1, s[1] and s[5] are both 'b'.
    No smaller index satisfies the condition, so the answer is 1.
 */



class Solution {
public:
    int firstMatchingIndex(string s) {
        int left = 0;
        int n = s.size();

        for (int i = n - 1; i >= 0; i--) {
            if (s[left] == s[i]) {
                return left;
            }

            left++;
        }

        return -1;
    }
};