/**
3964. Minimum Lights to Illuminate a Road
    You are given an integer array lights of length n, representing positions 0 through n - 1 on a road.
    For each position i:
    If lights[i] = v, where v > 0, there is a working bulb at position i that illuminates every position from max(0, i - v) to min(n - 1, i + v), inclusive.
    If lights[i] = 0, there is no working bulb at position i.
    A position is visible if it is illuminated by at least one working bulb.
    You may install additional bulbs at any positions. Each additional bulb installed at position j illuminates positions from max(0, j - 1) to min(n - 1, j + 1), inclusive.
    Return the minimum number of additional bulbs required to make every position on the road visible.

    Example :
    Input: lights = [0,0,0,0]
    Output: 2
    Explanation:
    One optimal placement is:
    Install an additional bulb at position 1, illuminating positions [0, 1, 2].
    Install an additional bulb at position 3, illuminating positions [2, 3].
    Therefore, the minimum number of additional bulbs required is 2.
 */



class Solution {
public:
    int minLights(vector<int>& lights) {
        int n = lights.size();
        int r = -1;

        for (int i = 0; i < n; i++) {
            int x = lights[i];

            if (x > 0)
                r = max(r, i + x);
            else if (i <= r)
                lights[i] = -1;
        }

        int l = n, gap = 0, ans = 0;

        for (int i = n - 1; i >= 0; i--) {
            int x = lights[i];

            if (x > 0)
                l = min(l, i - x);

            if (x == 0 && i < l) {
                gap++;
            } else {
                ans += (gap + 2) / 3;
                gap = 0;
            }
        }

        return ans + (gap + 2) / 3;
    }
};