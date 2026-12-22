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



class Solution {
public:
    int minDeletion(string s, int k) {
        vector<int> freq(26, 0);

        for (char ch : s)
            freq[ch - 'a']++;

        sort(freq.begin(), freq.end());

        int distinct = 0, ans = 0;

        for (int f : freq)
            if (f > 0)
                distinct++;

        for (int f : freq) {
            if (distinct <= k)
                break;

            if (f > 0) {
                ans += f;
                distinct--;
            }
        }

        return ans;
    }
};