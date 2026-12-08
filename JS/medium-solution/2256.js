/**
2256. Minimum Average Difference
    You are given a 0-indexed integer array nums of length n.
    The average difference of the index i is the absolute difference between the average of the first i + 1 elements of nums and the average of the last n - i - 1 elements. Both averages should be rounded down to the nearest integer.
    Return the index with the minimum average difference. If there are multiple such indices, return the smallest one.
    Note:
    The absolute difference of two numbers is the absolute value of their difference.
    The average of n elements is the sum of the n elements divided (integer division) by n.
    The average of 0 elements is considered to be 0.
    
    Example :
    Input: nums = [2,5,3,9,5,3]
    Output: 3
    Explanation:
    - The average difference of index 0 is: |2 / 1 - (5 + 3 + 9 + 5 + 3) / 5| = |2 / 1 - 25 / 5| = |2 - 5| = 3.
    - The average difference of index 1 is: |(2 + 5) / 2 - (3 + 9 + 5 + 3) / 4| = |7 / 2 - 20 / 4| = |3 - 5| = 2.
    - The average difference of index 2 is: |(2 + 5 + 3) / 3 - (9 + 5 + 3) / 3| = |10 / 3 - 17 / 3| = |3 - 5| = 2.
    - The average difference of index 3 is: |(2 + 5 + 3 + 9) / 4 - (5 + 3) / 2| = |19 / 4 - 8 / 2| = |4 - 4| = 0.
    - The average difference of index 4 is: |(2 + 5 + 3 + 9 + 5) / 5 - 3 / 1| = |24 / 5 - 3 / 1| = |4 - 3| = 1.
    - The average difference of index 5 is: |(2 + 5 + 3 + 9 + 5 + 3) / 6 - 0| = |27 / 6 - 0| = |4 - 0| = 4.
    The average difference of index 3 is the minimum average difference so return 3.
 */



/**
 * @param {number[]} nums
 * @return {number}
 */
var minimumAverageDifference = function(nums) {
    let p_cur = 0;
    const n = nums.length;
    const total = nums.reduce((sum, num) => sum + num, 0);
    let res = Infinity;
    let idx = -1;

    for (let i = 0; i < n; i++) {
        p_cur += nums[i];

        const rest = (i === n - 1)
            ? 0
            : Math.floor((total - p_cur) / (n - i - 1));

        const avg_diff = Math.abs(
            Math.floor(p_cur / (i + 1)) - rest
        );

        if (avg_diff < res) {
            res = avg_diff;
            idx = i;
        }

        if (res === 0) {
            return idx;
        }
    }

    return idx;
};