"""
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
"""


class Solution:
    def minDeletion(self, s: str, k: int) -> int:
        freq = [0] * 26

        for ch in s:
            freq[ord(ch) - ord('a')] += 1

        freq.sort()

        distinct = sum(f > 0 for f in freq)
        ans = 0

        for f in freq:
            if distinct <= k:
                break

            if f > 0:
                ans += f
                distinct -= 1

        return ans