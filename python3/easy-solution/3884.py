"""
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
"""


class Solution:
    def firstMatchingIndex(self, s: str) -> int:
        left = 0
        n = len(s)
        for i in range(n - 1, -1, -1):
            if s[left] == s[i]:
                return left
            left += 1
        return -1