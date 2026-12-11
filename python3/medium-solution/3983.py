"""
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
"""


class Solution:
    def canMakeSubsequence(self, s: str, t: str) -> bool:
        i, j,  n = 0, 0, len(s)
        for ch in t:
            if ch == s[i]:
                i += 1
                if i == n:
                    return True
                if j < i:
                    j = i
                    continue
            elif i == j:
                j += 1
                if j == n:
                    return True
                continue
            if ch == s[j]:
                j += 1
                if j == n:
                    return True
        return False