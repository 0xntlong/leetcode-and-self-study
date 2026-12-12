/**
3732. Maximum Product of Three Elements After One Replacement
    ou are given an integer array nums.
    You must replace exactly one element in the array with any integer value in the range [-105, 105] (inclusive).
    After performing this single replacement, determine the maximum possible product of any three elements at distinct indices from the modified array.
    Return an integer denoting the maximum product achievable.
    Example :
    Input: nums = [-5,7,0]
    Output: 3500000
    Explanation:
    Replacing 0 with -105 gives the array [-5, 7, -105], which has a product (-5) * 7 * (-105) = 3500000. The maximum product is 3500000.
 */



/**
 * @param {number[]} nums
 * @return {number}
 */
var maxProduct = function(nums) {
    let a = 0, b = 0;

    for (const num of nums) {
        const x = Math.abs(num);

        if (x > a) {
            b = a;
            a = x;
        } else if (x > b) {
            b = x;
        }
    }

    return a * b * 100000;
};