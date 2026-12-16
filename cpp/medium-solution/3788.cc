/**
3738. Longest Non-Decreasing Subarray After Replacing at Most One Element
    You are given an integer array nums.
    You are allowed to replace at most one element in the array with any other integer value of your choice.
    Return the length of the longest non-decreasing subarray that can be obtained after performing at most one replacement.
    An array is said to be non-decreasing if each element is greater than or equal to its previous one (if it exists).

    Example :
    Input: nums = [1,2,3,1,2]
    Output: 4
    Explanation:
    Replacing nums[3] = 1 with 3 gives the array [1, 2, 3, 3, 2].
    The longest non-decreasing subarray is [1, 2, 3, 3], which has a length of 4.
 */


class Solution {
public:
    int longestSubarray(vector<int>& nums) {
        int n = nums.size();

        if (n <= 2)
            return n;

        int best = 2;
        int p = -(nums[0] <= nums[1]);
        int j = p + 1;

        for (int i = 2; i < n; i++) {
            if (nums[i - 1] > nums[i]) {
                best = max(best, i - p);

                p = (nums[i - 2] <= nums[i] ||
                     (i + 1 < n && nums[i - 1] <= nums[i + 1]))
                    ? j : i - 1;

                j = i;
            }
        }

        return p < 0 ? n : max(best, n - p);
    }
};