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




function sortItems(n: number, m: number, group: number[], beforeItems: number[][]): number[] {
    for (let i = 0; i < n; i++) {
        if (group[i] === -1) {
            group[i] = m++;
        }
    }

    const item_graph: number[][] = Array.from(
        { length: n }, () => []
    );

    const item_indegree: number[] = new Array(n).fill(0);

    const group_graph: Set<number>[] = Array.from(
        { length: m }, () => new Set<number>()
    );

    const group_indegree: number[] = new Array(m).fill(0);

    for (let item = 0; item < n; item++) {
        for (const prev of beforeItems[item]) {
            item_graph[prev].push(item);
            item_indegree[item]++;

            const prev_group = group[prev];
            const curr_group = group[item];

            if (prev_group !== curr_group) {
                if (!group_graph[prev_group].has(curr_group)) {
                    group_graph[prev_group].add(curr_group);
                    group_indegree[curr_group]++;
                }
            }
        }
    }

    const topo_sort = (
        graph: Iterable<number>[],
        indegree: number[]
    ): number[] => {
        const queue: number[] = [];
        const order: number[] = [];
        let front = 0;

        for (let i = 0; i < indegree.length; i++) {
            if (indegree[i] === 0) {
                queue.push(i);
            }
        }

        while (front < queue.length) {
            const node = queue[front++];
            order.push(node);

            for (const neighbor of graph[node]) {
                indegree[neighbor]--;

                if (indegree[neighbor] === 0) {
                    queue.push(neighbor);
                }
            }
        }

        return order;
    };

    const item_order = topo_sort(item_graph, item_indegree);

    if (item_order.length !== n) {
        return [];
    }

    const group_order = topo_sort(group_graph, group_indegree);

    if (group_order.length !== m) {
        return [];
    }

    const grouped_items: number[][] = Array.from(
        { length: m }, () => []
    );

    for (const item of item_order) {
        grouped_items[group[item]].push(item);
    }

    const result: number[] = [];

    for (const g of group_order) {
        for (const item of grouped_items[g]) {
            result.push(item);
        }
    }

    return result;
};