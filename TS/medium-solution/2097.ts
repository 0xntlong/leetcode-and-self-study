/*
2097. Valid Arrangement of Pairs
    You are given a 0-indexed 2D integer array pairs where pairs[i] = [starti, endi]. An arrangement of pairs is valid if for every index i where 1 <= i < pairs.length, we have endi-1 == starti.
    Return any valid arrangement of pairs.
    Note: The inputs will be generated such that there exists a valid arrangement of pairs.

    Example :
    Input: pairs = [[5,1],[4,5],[11,9],[9,4]]
    Output: [[11,9],[9,4],[4,5],[5,1]]
    Explanation:
    This is a valid arrangement since endi-1 always equals starti.
    end0 = 9 == 9 = start1 
    end1 = 4 == 4 = start2
    end2 = 5 == 5 = start3
*/

function validArrangement(pairs: number[][]): number[][] {
    const graph = new Map<number, number[]>();
    const degrees = new Map<number, number>();

    for (const [start, end] of pairs) {
        if (!graph.has(start)) {
            graph.set(start, []);
        }

        graph.get(start)!.push(end);

        degrees.set(start, (degrees.get(start) || 0) + 1);
        degrees.set(end, (degrees.get(end) || 0) - 1);
    }

    let start_node = pairs[0][0];

    for (const [node, degree] of degrees) {
        if (degree === 1) {
            start_node = node;
            break;
        }
    }

    const ans: number[][] = [];
    const stack: number[] = [start_node];

    while (stack.length > 0) {
        const node = stack[stack.length - 1];
        const neighbors = graph.get(node);

        if (neighbors && neighbors.length > 0) {
            const next_node = neighbors.pop()!;
            stack.push(next_node);
        } else {
            stack.pop();

            if (stack.length > 0) {
                ans.push([stack[stack.length - 1], node]);
            }
        }
    }

    return ans.reverse();
};