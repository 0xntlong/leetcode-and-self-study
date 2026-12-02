/**
1201. Ugly Number III
    An ugly number is a positive integer that is divisible by a, b, or c.
    Given four integers n, a, b, and c, return the nth ugly number.

    Example :
    Input: n = 3, a = 2, b = 3, c = 5
    Output: 4
    Explanation: The ugly numbers are 2, 3, 4, 5, 6, 8, 9, 10... The 3rd is 4.
 */



/**
 * @param {number} n
 * @param {number} a
 * @param {number} b
 * @param {number} c
 * @return {number}
 */
var nthUglyNumber = function(n, a, b, c) {
    n = BigInt(n);
    a = BigInt(a);
    b = BigInt(b);
    c = BigInt(c);

    const gcd = (a, b) => {
        while (b !== 0n) {
            [a, b] = [b, a % b];
        }
        return a;
    };

    const ab = a / gcd(a, b) * b;
    const ac = a / gcd(a, c) * c;
    const bc = b / gcd(b, c) * c;
    const abc = ab / gcd(ab, c) * c;

    let left = 1n, right = 2000000000n;

    while (left < right) {
        const middle = (left + right) / 2n;

        const count = middle / a + middle / b + middle / c
                    - middle / ab - middle / ac - middle / bc
                    + middle / abc;

        if (count >= n) {
            right = middle;
        } else {
            left = middle + 1n;
        }
    }

    return Number(left);
};