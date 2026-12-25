class Solution {
    /**
     * @param {number[][]} grid
     * @return {number}
     */
    closedIsland(grid: number[][]): number {
        let numClosedIslands = 0
        for (let row = 0; row < grid.length; row++) {
            for (let col = 0; col < grid[0].length; col++) {
                if (grid[row][col] === 0) {
                    if (this.isIslandClosed([row, col], grid)) numClosedIslands++;
                }
            }
        }

        return numClosedIslands;
    }

    isIslandClosed(startingPoint: [number, number], grid: number[][]): boolean {
        const stack: [number, number][] = [startingPoint];
        let result: boolean = true;
        while (stack.length !== 0) {
            const [row, col] = stack.pop()!;
            const rowInBounds = 0 <= row && row < grid.length;
            const colInBounds = 0 <= col && col < grid[0].length;
            if (!rowInBounds || !colInBounds) {
                result = false;
                continue;
            }
            if (grid[row][col] === 1) continue;
            grid[row][col] = 1;
            stack.push([row + 1, col]);
            stack.push([row - 1, col]);
            stack.push([row, col + 1]);
            stack.push([row, col - 1]);
        }

        return result;
    }
}
