/**
2295. Replace Elements in an Array
    You are given a 0-indexed array nums that consists of n distinct positive integers. Apply m operations to this array, where in the ith operation you replace the number operations[i][0] with operations[i][1].
    It is guaranteed that in the ith operation:
    operations[i][0] exists in nums.
    operations[i][1] does not exist in nums.
    Return the array obtained after applying all the operations.
    Example :
    Input: nums = [1,2,4,6], operations = [[1,3],[4,7],[6,1]]
    Output: [3,2,7,1]
    Explanation: We perform the following operations on nums:
    - Replace the number 1 with 3. nums becomes [3,2,4,6].
    - Replace the number 4 with 7. nums becomes [3,2,7,6].
    - Replace the number 6 with 1. nums becomes [3,2,7,1].
    We return the final array [3,2,7,1].
 */

#include <bits/stdc++.h>
using namespace std;


class Solution {
public:
    vector<int> arrayChange(vector<int>& nums, vector<vector<int>>& operations) {
        unordered_map<int, int> mp;

        for (int i = operations.size() - 1; i >= 0; i--) {
            int x = operations[i][0];
            int y = operations[i][1];

            mp[x] = mp.count(y) ? mp[y] : y;
        }

        for (int& x : nums) {
            if (mp.count(x)) {
                x = mp[x];
            }
        }

        return nums;
    }
};