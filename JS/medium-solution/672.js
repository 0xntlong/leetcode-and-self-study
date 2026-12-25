/**
672. Bulb Switcher II
    There is a room with n bulbs labeled from 1 to n that all are turned on initially, and four buttons on the wall. Each of the four buttons has a different functionality where:
    Button 1: Flips the status of all the bulbs.
    Button 2: Flips the status of all the bulbs with even labels (i.e., 2, 4, ...).
    Button 3: Flips the status of all the bulbs with odd labels (i.e., 1, 3, ...).
    Button 4: Flips the status of all the bulbs with a label j = 3k + 1 where k = 0, 1, 2, ... (i.e., 1, 4, 7, 10, ...).
    You must make exactly presses button presses in total. For each press, you may pick any of the four buttons to press.
    Given the two integers n and presses, return the number of different possible statuses after performing all presses button presses.
    Example :
    Input: n = 1, presses = 1
    Output: 2
    Explanation: Status can be:
    - [off] by pressing button 1
    - [on] by pressing button 2
 */


/**
 * @param {number} n
 * @param {number} presses
 * @return {number}
 */
var flipLights = function(n, presses) {
    const dp = [
        [0, 1, 1, 1],
        [0, 2, 3, 4],
        [0, 2, 4, 7],
        [0, 2, 4, 8]
    ];

    n = Math.min(n, 3);
    presses = Math.min(presses, 3);

    return dp[presses][n];
};