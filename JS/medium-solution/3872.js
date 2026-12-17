/**
3872. Longest Arithmetic Sequence After Changing At Most One Element
    You are given an integer array nums.
    A subarray is arithmetic if the difference between consecutive elements in the subarray is constant.
    You can replace at most one element in nums with any integer. Then, you select an arithmetic subarray from nums.
    Return an integer denoting the maximum length of the arithmetic subarray you can select.

    Example :
    Input: nums = [9,7,5,10,1]
    Output: 5
    Explanation:
    Replace nums[3] = 10 with 3. The array becomes [9, 7, 5, 3, 1].
    Select the subarray [9, 7, 5, 3, 1], which is arithmetic because consecutive elements have a common difference of -2.
 */



/**
 * @param {number[]} nums
 * @return {number}
 */
var longestArithmetic = function(nums) {
    const n = nums.length;

    if (n <= 2)
        return n;

    let res = 2, l = 0;
    let d = nums[1] - nums[0];
    let r = 2;

    while (r < n) {
        const d2 = nums[r] - nums[r - 1];

        if (d2 === d) {
            r++;
            continue;
        }

        if (r + 1 < n &&
            nums[r + 1] - nums[r - 1] === 2 * d) {
            let i = r + 2;

            while (i < n && nums[i] - nums[i - 1] === d) {
                i++;
            }

            res = Math.max(res, i - l);

            if (i > r + 2) {
                l = r + 1;
                r = i;
                continue;
            }
        }
        else if (l > 1 && nums[l] - nums[l - 2] === 2 * d) {
            res = Math.max(res, r - l + 2);
        }
        else {
            res = Math.max(res, r - l + 1);
        }

        d = d2;
        l = r - 1;
        r++;
    }

    if (l > 1 && nums[l] - nums[l - 2] === 2 * d)
        res = Math.max(res, n - l + 2);
    else
        res = Math.max(res, n - l + (l > 0 ? 1 : 0));

    return res;
};