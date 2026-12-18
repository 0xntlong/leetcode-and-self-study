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


#include <vector>
#include <numeric>
#include <deque>
using namespace std;
class Solution {
public:
    long long minimumCost(vector<int>& nums, vector<int>& cost, int k) {
        long long total = accumulate(cost.begin(), cost.end(), 0LL);
        long long a = 0, b = 0, dp = 0;

        deque<pair<long long, long long>> q;
        q.push_back({0, 0});

        auto f = [](auto line, long long x) {
            return line.first * x + line.second;
        };

        for (int i = 0; i < nums.size(); i++) {
            a += nums[i];
            b += cost[i];

            while (q.size() > 1 && f(q[0], a) >= f(q[1], a))
                q.pop_front();

            dp = a * b + f(q[0], a);

            long long m = -b;
            long long c = dp + k * (total - b);

            while (q.size() > 1) {
                auto [m1, c1] = q[q.size() - 2];
                auto [m2, c2] = q.back();

                if ((__int128)(c2 - c1) * (m2 - m) <
                    (__int128)(c - c2) * (m1 - m2))
                    break;

                q.pop_back();
            }

            q.push_back({m, c});
        }

        return dp + k * total;
    }
};