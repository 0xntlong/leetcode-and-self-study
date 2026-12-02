"""
1202. Smallest String With Swaps
    You are given a string s, and an array of pairs of indices in the string pairs where pairs[i] = [a, b] indicates 2 indices(0-indexed) of the string.
    You can swap the characters at any pair of indices in the given pairs any number of times.
    Return the lexicographically smallest string that s can be changed to after using the swaps.

    Example:
    Input: s = "dcab", pairs = [[0,3],[1,2]]
    Output: "bacd"
    Explaination: 
    Swap s[0] and s[3], s = "bcad"
    Swap s[1] and s[2], s = "bacd"
"""


from collections import defaultdict

class Solution:
    def smallestStringWithSwaps(self, s: str, pairs: list[list[int]]) -> str:
        roots = [(i) for i in range(len(s))]
        
        def find(i):
            if roots[i] != i:
                roots[i] = find(roots[i])
            return roots[i]

        def union(a, b):
            pa, pb = find(a), find(b)
            if pa != pb:
                roots[pb] = pa

        for (a, b) in pairs:
            union(a,b)

        word_map = defaultdict(list)

        for i in range(len(s)):
            key = find(i)
            word_map[key].append(s[i])
        
        for root in word_map:
            word_map[root] = sorted(word_map[root], reverse=True)
        
        res = []
        for i in range(len(s)):
            key = find(i)
            pop = word_map[key].pop()
            res.append(pop)
        
        return "".join(res)