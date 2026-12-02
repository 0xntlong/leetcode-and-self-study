/**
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
 */



function smallestStringWithSwaps(s: string, pairs: number[][]): string {
    const n = s.length;
    const roots: number[] = Array.from({ length: n }, (_, i) => i);

    const find = (i: number): number => {
        while (roots[i] !== i) {
            roots[i] = roots[roots[i]];
            i = roots[i];
        }

        return i;
    };

    const union = (a: number, b: number): void => {
        const pa = find(a);
        const pb = find(b);

        if (pa !== pb) {
            roots[pb] = pa;
        }
    };

    for (const [a, b] of pairs) {
        union(a, b);
    }

    const word_map = new Map<number, string[]>();

    for (let i = 0; i < n; i++) {
        const key = find(i);

        if (!word_map.has(key)) {
            word_map.set(key, []);
        }

        word_map.get(key)!.push(s[i]);
    }

    for (const chars of word_map.values()) {
        chars.sort((a, b) => b.charCodeAt(0) - a.charCodeAt(0));
    }

    const res: string[] = [];

    for (let i = 0; i < n; i++) {
        const key = find(i);
        res.push(word_map.get(key)!.pop()!);
    }

    return res.join("");
};