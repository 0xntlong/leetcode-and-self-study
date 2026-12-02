/**
1201. Ugly Number III
    An ugly number is a positive integer that is divisible by a, b, or c.
    Given four integers n, a, b, and c, return the nth ugly number.

    Example :
    Input: n = 3, a = 2, b = 3, c = 5
    Output: 4
    Explanation: The ugly numbers are 2, 3, 4, 5, 6, 8, 9, 10... The 3rd is 4.
 */



function nthUglyNumber(n: number, a: number, b: number, c: number): number {
    const N = BigInt(n);
    const A = BigInt(a);
    const B = BigInt(b);
    const C = BigInt(c);

    const gcd = (a: bigint, b: bigint): bigint => {
        while (b !== 0n) {
            [a, b] = [b, a % b];
        }
        return a;
    };

    const ab = A / gcd(A, B) * B;
    const ac = A / gcd(A, C) * C;
    const bc = B / gcd(B, C) * C;
    const abc = ab / gcd(ab, C) * C;

    let left = 1n, right = 2000000000n;

    while (left < right) {
        const middle = (left + right) / 2n;

        const count = middle / A + middle / B + middle / C
                    - middle / ab - middle / ac - middle / bc
                    + middle / abc;

        if (count >= N) {
            right = middle;
        } else {
            left = middle + 1n;
        }
    }

    return Number(left);
};