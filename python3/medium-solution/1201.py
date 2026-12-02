"""
1201. Ugly Number III
    An ugly number is a positive integer that is divisible by a, b, or c.
    Given four integers n, a, b, and c, return the nth ugly number.

    Example :
    Input: n = 3, a = 2, b = 3, c = 5
    Output: 4
    Explanation: The ugly numbers are 2, 3, 4, 5, 6, 8, 9, 10... The 3rd is 4.
"""


from math import gcd

class Solution:
    def nthUglyNumber(self, n: int, a: int, b: int, c: int) -> int:
        ab = a // gcd(a, b) * b
        ac = a // gcd(a, c) * c
        bc = b // gcd(b, c) * c
        abc = ab // gcd(ab, c) * c
        left, right = 1, 2 * 10**9
        while left < right:
            middle = (left + right) // 2
            count = (middle // a + middle // b + middle // c
                     - middle // ab - middle // ac - middle // bc + middle // abc)
            if count >= n:
                right = middle
            else:
                left = middle + 1
        return left