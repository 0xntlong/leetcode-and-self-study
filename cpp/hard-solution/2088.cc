/**
2088. Count Fertile Pyramids in a Land
    A farmer has a rectangular grid of land with m rows and n columns that can be divided into unit cells. Each cell is either fertile (represented by a 1) or barren (represented by a 0). All cells outside the grid are considered barren.
    A pyramidal plot of land can be defined as a set of cells with the following criteria:
    The number of cells in the set has to be greater than 1 and all cells must be fertile.
    The apex of a pyramid is the topmost cell of the pyramid. The height of a pyramid is the number of rows it covers. Let (r, c) be the apex of the pyramid, and its height be h. Then, the plot comprises of cells (i, j) where r <= i <= r + h - 1 and c - (i - r) <= j <= c + (i - r).
    An inverse pyramidal plot of land can be defined as a set of cells with similar criteria:
    The number of cells in the set has to be greater than 1 and all cells must be fertile.
    The apex of an inverse pyramid is the bottommost cell of the inverse pyramid. The height of an inverse pyramid is the number of rows it covers. Let (r, c) be the apex of the pyramid, and its height be h. Then, the plot comprises of cells (i, j) where r - h + 1 <= i <= r and c - (r - i) <= j <= c + (r - i).
    Some examples of valid and invalid pyramidal (and inverse pyramidal) plots are shown below. Black cells indicate fertile cells.

    Given a 0-indexed m x n binary matrix grid representing the farmland, return the total number of pyramidal and inverse pyramidal plots that can be found in grid.

    Example :

    Input: grid = [[0,1,1,0],[1,1,1,1]]
    Output: 2
    Explanation: The 2 possible pyramidal plots are shown in blue and red respectively.
    There are no inverse pyramidal plots in this grid. 
    Hence total number of pyramidal and inverse pyramidal plots is 2 + 0 = 2.

 */


class Solution {
public:
    int countPyramids(vector<vector<int>>& grid) {
        int width = grid[0].size();
        int height = grid.size();

        auto count = [&](bool reversed) {
            vector<int> previous_heights(width, 0);
            vector<int> previous_row(width, 0);
            int total = 0;

            for (int i = 0; i < height; i++) {
                const auto& row = grid[reversed ? height - 1 - i : i];
                vector<int> heights = row;

                for (int column = 1; column < width - 1; column++) {
                    if (row[column] && previous_row[column]) {
                        int extra = min(previous_heights[column - 1],
                                        previous_heights[column + 1]);

                        heights[column] += extra;
                        total += extra;
                    }
                }

                previous_heights = move(heights);
                previous_row = row;
            }

            return total;
        };

        return count(false) + count(true);

    }
};