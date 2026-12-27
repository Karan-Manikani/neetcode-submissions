class Solution {
    private readonly INF: number = 2147483647;
    /**
     * @param {number[][]} grid
     */
    islandsAndTreasure(grid: number[][]): void {
        const queue: [number, number][] = [];
        const directions: [number, number][] = [ [0, 1], [1, 0], [0, -1], [-1, 0]];
        for (let row = 0; row < grid.length; row++) {
            for (let col = 0; col < grid[0].length; col++) {
                if (grid[row][col] === 0) queue.push([row, col]);
            }
        }

        let queueHead = 0;
        while (queueHead < queue.length) {
            const [row, col] = queue[queueHead++];
            for (const [dr, dc] of directions) {
                const newRow = row + dr;
                const newCol = col + dc;
                if (!this.rowInBounds(newRow, grid) || !this.colInBounds(newCol, grid) || grid[newRow][newCol] !== this.INF)
                    continue;
                queue.push([newRow, newCol]);
                grid[newRow][newCol] = grid[row][col] + 1;
            }
        }
    }

    private rowInBounds(row: number, grid: number[][]): boolean {
        return 0 <= row && row < grid.length;
    }

    private colInBounds(col: number, grid: number[][]): boolean {
        return 0 <= col && col < grid[0].length;
    }
}
