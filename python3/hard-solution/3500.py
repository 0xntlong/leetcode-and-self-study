"""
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
"""



class Solution:
    def minimumCost(self, nums: List[int], cost: List[int], k: int) -> int:
        total = sum(cost)
        a = b = dp = 0
        q = deque([(0, 0)])

        def f(line, x):
            return line[0] * x + line[1]

        for x, y in zip(nums, cost):
            a += x
            b += y

            while len(q) > 1 and f(q[0], a) >= f(q[1], a):
                q.popleft()

            dp = a * b + f(q[0], a)
            m, c = -b, dp + k * (total - b)

            while len(q) > 1:
                m1, c1 = q[-2]
                m2, c2 = q[-1]

                if (c2 - c1) * (m2 - m) < (c - c2) * (m1 - m2):
                    break

                q.pop()

            q.append((m, c))

        return dp + k * total