/**
2104. Sum of Subarray Ranges
    You are given an integer array nums. The range of a subarray of nums is the difference between the largest and smallest element in the subarray.
    Return the sum of all subarray ranges of nums.
    A subarray is a contiguous non-empty sequence of elements within an array.

    Example :
    Input: nums = [1,2,3]
    Output: 4
    Explanation: The 6 subarrays of nums are the following:
    [1], range = largest - smallest = 1 - 1 = 0 
    [2], range = 2 - 2 = 0
    [3], range = 3 - 3 = 0
    [1,2], range = 2 - 1 = 1
    [2,3], range = 3 - 2 = 1
    [1,2,3], range = 3 - 1 = 2
    So the sum of all ranges is 0 + 0 + 0 + 1 + 1 + 2 = 4.
 */



class Solution {
public:
    long long subArrayRanges(vector<int>& nums) {
        int n = nums.size();
        long long ans = 0;
        vector<int> st;

        for (int i = 0; i <= n; i++) {
            while (!st.empty() &&
                   (i == n || nums[st.back()] < nums[i])) {
                int j = st.back();
                st.pop_back();

                int left = j - (st.empty() ? -1 : st.back());
                int right = i - j;

                ans += 1LL * nums[j] * left * right;
            }

            st.push_back(i);
        }

        st.clear();

        for (int i = 0; i <= n; i++) {
            while (!st.empty() &&
                   (i == n || nums[st.back()] > nums[i])) {
                int j = st.back();
                st.pop_back();

                int left = j - (st.empty() ? -1 : st.back());
                int right = i - j;

                ans -= 1LL * nums[j] * left * right;
            }

            st.push_back(i);
        }

        return ans;
    }
};