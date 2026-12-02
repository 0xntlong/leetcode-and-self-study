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



class Solution {
public:
    string smallestStringWithSwaps(string s, vector<vector<int>>& pairs) {
        int n = s.size();
        vector<int> roots(n);
        iota(roots.begin(), roots.end(), 0);

        function<int(int)> find = [&](int i) {
            if (roots[i] != i) {
                roots[i] = find(roots[i]);
            }
            return roots[i];
        };

        auto unite = [&](int a, int b) {
            int pa = find(a), pb = find(b);

            if (pa != pb) {
                roots[pb] = pa;
            }
        };

        for (auto& p : pairs) {
            unite(p[0], p[1]);
        }

        unordered_map<int, vector<char>> word_map;

        for (int i = 0; i < n; i++) {
            word_map[find(i)].push_back(s[i]);
        }

        for (auto& [root, chars] : word_map) {
            sort(chars.rbegin(), chars.rend());
        }

        string res;

        for (int i = 0; i < n; i++) {
            int key = find(i);
            res += word_map[key].back();
            word_map[key].pop_back();
        }

        return res;

    }
};