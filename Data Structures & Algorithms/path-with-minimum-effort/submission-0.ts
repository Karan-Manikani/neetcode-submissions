interface QueueNode {
    row: number;
    col: number;
    absDiff: number;
}

class Solution {
    private readonly DIRECTIONS: number[][] = [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1],
    ];
    /**
     * @param {number[][]} heights
     * @return {number}
     */
    minimumEffortPath(heights: number[][]): number {
        const ROWS = heights.length;
        const COLS = heights[0].length;
        const minEffort: number[][] = Array.from({ length: ROWS }, () =>
            Array(COLS).fill(Infinity),
        );

        const pq = new PriorityQueue<QueueNode>((a, b) => a.absDiff - b.absDiff);
        pq.enqueue({ row: 0, col: 0, absDiff: 0 });
        minEffort[0][0] = 0;

        while (pq.size() !== 0) {
            const node = pq.dequeue();
            for (const [dRow, dCol] of this.DIRECTIONS) {
                const newRow = dRow + node.row;
                const newCol = dCol + node.col;
                if (newRow < 0 || newCol < 0 || newRow >= ROWS || newCol >= COLS) continue;
                const effort = Math.max(
                    minEffort[node.row][node.col],
                    Math.abs(heights[node.row][node.col] - heights[newRow][newCol]),
                );
                if (effort >= minEffort[newRow][newCol]) continue;
                minEffort[newRow][newCol] = effort;
                pq.enqueue({ row: newRow, col: newCol, absDiff: effort });
            }

        }

        return minEffort[ROWS - 1][COLS - 1];
    }
}
