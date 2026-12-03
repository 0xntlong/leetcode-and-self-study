/**
1203. Sort Items by Groups Respecting Dependencies
    There are n items each belonging to zero or one of m groups where group[i] is the group that the i-th item belongs to and it's equal to -1 if the i-th item belongs to no group. The items and the groups are zero indexed. A group can have no item belonging to it.
    Return a sorted list of the items such that:
    The items that belong to the same group are next to each other in the sorted list.
    There are some relations between these items where beforeItems[i] is a list containing all the items that should come before the i-th item in the sorted array (to the left of the i-th item).
    Return any solution if there is more than one solution and return an empty list if there is no solution.
    Example :
    Input: n = 8, m = 2, group = [-1,-1,1,0,0,1,0,-1], beforeItems = [[],[6],[5],[6],[3,6],[],[],[]]
    Output: [6,3,4,1,5,2,0,7]
 */




class Solution {
public:
    vector<int> sortItems(int n, int m, vector<int>& group, vector<vector<int>>& beforeItems) {
        for (int i = 0; i < n; i++) {
            if (group[i] == -1) {
                group[i] = m++;
            }
        }

        vector<vector<int>> item_graph(n);
        vector<int> item_indegree(n, 0);

        vector<unordered_set<int>> group_graph(m);
        vector<int> group_indegree(m, 0);

        for (int item = 0; item < n; item++) {
            for (int prev : beforeItems[item]) {
                item_graph[prev].push_back(item);
                item_indegree[item]++;

                int prev_group = group[prev];
                int curr_group = group[item];

                if (prev_group != curr_group) {
                    if (group_graph[prev_group].insert(curr_group).second) {
                        group_indegree[curr_group]++;
                    }
                }
            }
        }

        auto topo_sort = [](auto& graph, vector<int>& indegree) {
            queue<int> q;
            vector<int> order;

            for (int i = 0; i < indegree.size(); i++) {
                if (indegree[i] == 0) {
                    q.push(i);
                }
            }

            while (!q.empty()) {
                int node = q.front();
                q.pop();

                order.push_back(node);

                for (int neighbor : graph[node]) {
                    indegree[neighbor]--;

                    if (indegree[neighbor] == 0) {
                        q.push(neighbor);
                    }
                }
            }

            return order;
        };

        vector<int> item_order = topo_sort(item_graph, item_indegree);

        if (item_order.size() != n) {
            return {};
        }

        vector<int> group_order = topo_sort(group_graph, group_indegree);

        if (group_order.size() != m) {
            return {};
        }

        vector<vector<int>> grouped_items(m);

        for (int item : item_order) {
            grouped_items[group[item]].push_back(item);
        }

        vector<int> result;

        for (int g : group_order) {
            result.insert(result.end(),
                          grouped_items[g].begin(),
                          grouped_items[g].end());
        }

        return result;
    }
};