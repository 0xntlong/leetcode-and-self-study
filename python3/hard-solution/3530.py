"""
3530. Maximum Profit from Valid Topological Order in DAG
    You are given a Directed Acyclic Graph (DAG) with n nodes labeled from 0 to n - 1, represented by a 2D array edges, where edges[i] = [ui, vi] indicates a directed edge from node ui to vi. Each node has an associated score given in an array score, where score[i] represents the score of node i.
    You must process the nodes in a valid topological order. Each node is assigned a 1-based position in the processing order.
    The profit is calculated by summing up the product of each node's score and its position in the ordering.
    Return the maximum possible profit achievable with an optimal topological order.
    A topological order of a DAG is a linear ordering of its nodes such that for every directed edge u → v, node u comes before v in the ordering.

    Example :
    Input: n = 2, edges = [[0,1]], score = [2,3]
    Output: 8
    Explanation:
    Node 1 depends on node 0, so a valid order is [0, 1].
    Node	Processing Order	Score	Multiplier	Profit Calculation
    0	1st	2	1	2 x 1 = 2
    1	2nd	3	2	3 x 2 = 6
    The maximum total profit achievable over all valid topological orders is 2 + 6 = 8.
"""

from ast import List
from typing import Counter


class Solution:
    def kthDistinct(self, arr: List[str], k: int) -> str:
        count = Counter(arr)
        for i in arr:
            if count[i] == 1:
                k -= 1
                if k == 0:
                    return i
        return ''