"""
1203. Sort Items by Groups Respecting Dependencies
    There are n items each belonging to zero or one of m groups where group[i] is the group that the i-th item belongs to and it's equal to -1 if the i-th item belongs to no group. The items and the groups are zero indexed. A group can have no item belonging to it.
    Return a sorted list of the items such that:
    The items that belong to the same group are next to each other in the sorted list.
    There are some relations between these items where beforeItems[i] is a list containing all the items that should come before the i-th item in the sorted array (to the left of the i-th item).
    Return any solution if there is more than one solution and return an empty list if there is no solution.
    Example :
    Input: n = 8, m = 2, group = [-1,-1,1,0,0,1,0,-1], beforeItems = [[],[6],[5],[6],[3,6],[],[],[]]
    Output: [6,3,4,1,5,2,0,7]
"""

from collections import deque
class Solution:
    def sortItems(self, n: int, m: int, group: list[int], beforeItems: list[list[int]]) -> list[int]:
        for i in range(n):
            if group[i] == -1:
                group[i] = m
                m += 1

        item_graph = [[] for _ in range(n)]
        item_indegree = [0] * n

        group_graph = [set() for _ in range(m)]
        group_indegree = [0] * m

        for item in range(n):
            for prev in beforeItems[item]:

                item_graph[prev].append(item)
                item_indegree[item] += 1

                prev_group = group[prev]
                curr_group = group[item]

                if prev_group != curr_group:
                    if curr_group not in group_graph[prev_group]:
                        group_graph[prev_group].add(curr_group)
                        group_indegree[curr_group] += 1

        def topo_sort(graph, indegree):
            queue = deque()

            for i in range(len(indegree)):
                if indegree[i] == 0:
                    queue.append(i)

            order = []

            while queue:
                node = queue.popleft()
                order.append(node)

                for neighbor in graph[node]:
                    indegree[neighbor] -= 1

                    if indegree[neighbor] == 0:
                        queue.append(neighbor)

            return order

        item_order = topo_sort(item_graph, item_indegree)

        if len(item_order) != n:
            return []

        group_order = topo_sort(group_graph, group_indegree)

        if len(group_order) != m:
            return []

        grouped_items = [[] for _ in range(m)]

        for item in item_order:
            grouped_items[group[item]].append(item)

        result = []

        for g in group_order:
            result.extend(grouped_items[g])

        return result