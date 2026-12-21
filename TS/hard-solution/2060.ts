/**
2060. Check if an Original String Exists Given Two Encoded Strings
    An original string, consisting of lowercase English letters, can be encoded by the following steps:
    Arbitrarily split it into a sequence of some number of non-empty substrings.
    Arbitrarily choose some elements (possibly none) of the sequence, and replace each with its length (as a numeric string).
    Concatenate the sequence as the encoded string.
    For example, one way to encode an original string "abcdefghijklmnop" might be:
    Split it as a sequence: ["ab", "cdefghijklmn", "o", "p"].
    Choose the second and third elements to be replaced by their lengths, respectively. The sequence becomes ["ab", "12", "1", "p"].
    Concatenate the elements of the sequence to get the encoded string: "ab121p".
    Given two encoded strings s1 and s2, consisting of lowercase English letters and digits 1-9 (inclusive), return true if there exists an original string that could be encoded as both s1 and s2. Otherwise, return false.
    Note: The test cases are generated such that the number of consecutive digits in s1 and s2 does not exceed 3.

    Example :
    Input: s1 = "internationalization", s2 = "i18n"
    Output: true
    Explanation: It is possible that "internationalization" was the original string.
    - "internationalization" 
    -> Split:       ["internationalization"]
    -> Do not replace any element
    -> Concatenate:  "internationalization", which is s1.
    - "internationalization"
    -> Split:       ["i", "nternationalizatio", "n"]
    -> Replace:     ["i", "18",                 "n"]
    -> Concatenate:  "i18n", which is s2
 */



function possiblyEquals(s1: string, s2: string): boolean {
    const n = s1.length, m = s2.length;
    const seen = new Set<number>();

    const digit = (c: string): boolean => c >= '0' && c <= '9';

    function dfs(i: number, j: number, d: number): boolean {
        if (i === n && j === m)
            return d === 0;

        const key = (i * (m + 1) + j) * 2001 + d + 1000;

        if (seen.has(key))
            return false;

        seen.add(key);

        if (d <= 0 && i < n && digit(s1[i])) {
            let v = 0;

            for (let k = i; k < n && digit(s1[k]); k++) {
                v = v * 10 + Number(s1[k]);

                if (dfs(k + 1, j, d + v))
                    return true;
            }

            return false;
        }

        if (d >= 0 && j < m && digit(s2[j])) {
            let v = 0;

            for (let k = j; k < m && digit(s2[k]); k++) {
                v = v * 10 + Number(s2[k]);

                if (dfs(i, k + 1, d - v))
                    return true;
            }

            return false;
        }

        if (d > 0)
            return j < m && dfs(i, j + 1, d - 1);

        if (d < 0)
            return i < n && dfs(i + 1, j, d + 1);

        return i < n && j < m &&
               s1[i] === s2[j] && dfs(i + 1, j + 1, 0);
    }

    return dfs(0, 0, 0);
};