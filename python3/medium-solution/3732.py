"""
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
"""

from typing import List

class Solution:
    def maxProduct(self, nums: List[int]) -> int:
        a = b = 0  
        for x in map(abs, nums):
            if x > a:
                a, b = x, a
            elif x > b:
                b = x
        return a * b * 10**5