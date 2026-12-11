/**
3983. Subsequence After One Replacement
    You are given two strings s and t consisting of lowercase English letters.
    You may choose at most one index in s and replace the character at that index with any lowercase English letter.
    Return true if it is possible to make s a subsequence of t; otherwise, return false.

    Example :
    Input: s = "cat", t = "chat"
    Output: true
    Explanation:
    Replace s[1] from 'a' to 'h'. The resulting string is "cht".
    "cht" is a subsequence of "chat" because we can match 'c', 'h', and 't' in order.
 */

#include <bits/stdc++.h>
using namespace std;

class Solution {
public:
    bool canMakeSubsequence(string s, string t) {
        int i = 0, j = 0, n = s.size();

        for (char ch : t) {
            if (ch == s[i]) {
                i++;

                if (i == n)
                    return true;

                if (j < i) {
                    j = i;
                    continue;
                }
            } else if (i == j) {
                j++;

                if (j == n)
                    return true;

                continue;
            }

            if (ch == s[j]) {
                j++;

                if (j == n)
                    return true;
            }
        }

        return false;
    }
};