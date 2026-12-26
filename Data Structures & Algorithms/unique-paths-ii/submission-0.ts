class Solution {
    /**
     * @param {number[][]} grid
     * @return {number}
     */
    uniquePathsWithObstacles(grid: number[][]): number {
        const dp = Array.from({ length: grid.length }, () => Array(grid[0].length).fill(0));
        const lastRow = dp.length - 1
        const lastCol = dp[0].length - 1;
        for (let row = lastRow; row >= 0; row--) {
            for (let col = lastCol; col >= 0; col--) {
                if (row === lastRow && col === lastCol) {
                    dp[row][col] = grid[row][col] === 1 ? 0 : 1;
                    continue;
                };
                const rightPaths = col < lastCol ? dp[row][col + 1] : 0;
                const bottomPaths = row < lastRow ? dp[row + 1][col] : 0;
                dp[row][col] = grid[row][col] === 1 ? 0 : rightPaths + bottomPaths;
            }
        }

        return dp[0][0];
    }
}
