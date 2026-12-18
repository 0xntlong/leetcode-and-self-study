/**
3500. Minimum Cost to Divide Array Into Subarrays
    You are given two integer arrays, nums and cost, of the same size, and an integer k.
    You can divide nums into subarrays. The cost of the ith subarray consisting of elements nums[l..r] is:
    (nums[0] + nums[1] + ... + nums[r] + k * i) * (cost[l] + cost[l + 1] + ... + cost[r]).
    Note that i represents the order of the subarray: 1 for the first subarray, 2 for the second, and so on.
    Return the minimum total cost possible from any valid division.

    Example :
    Input: nums = [3,1,4], cost = [4,6,6], k = 1
    Output: 110
    Explanation:
    The minimum total cost possible can be achieved by dividing nums into subarrays [3, 1] and [4].
    The cost of the first subarray [3,1] is (3 + 1 + 1 * 1) * (4 + 6) = 50.
    The cost of the second subarray [4] is (3 + 1 + 4 + 1 * 2) * 6 = 60.
 */



/**
 * @param {number[]} nums
 * @param {number[]} cost
 * @param {number} k
 * @return {number}
 */
var minimumCost = function(nums, cost, k) {
    const total = cost.reduce((s, x) => s + BigInt(x), 0n);
    const K = BigInt(k);

    let a = 0n, b = 0n, dp = 0n;
    const q = [[0n, 0n]];
    let left = 0;

    const f = (line, x) => line[0] * x + line[1];

    for (let i = 0; i < nums.length; i++) {
        a += BigInt(nums[i]);
        b += BigInt(cost[i]);

        while (q.length - left > 1 &&
               f(q[left], a) >= f(q[left + 1], a))
            left++;

        dp = a * b + f(q[left], a);

        const m = -b;
        const c = dp + K * (total - b);

        while (q.length - left > 1) {
            const [m1, c1] = q[q.length - 2];
            const [m2, c2] = q[q.length - 1];

            if ((c2 - c1) * (m2 - m) <
                (c - c2) * (m1 - m2))
                break;

            q.pop();
        }

        q.push([m, c]);
    }

    return Number(dp + K * total);
};