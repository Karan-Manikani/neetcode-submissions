class Solution {
    /**
     * @param {number[][]} matrix
     * @param {number} target
     * @return {boolean}
     */
    searchMatrix(matrix: number[][], target: number): boolean {
        const rows = matrix.length;
        const cols = matrix[0].length;
        let start = 0;
        let end = (rows * cols) - 1;
        while (start <= end) {
            const mid = Math.floor((start + end) / 2);
            const [i, j] = this.convertToCoordinates(mid, cols);
            if (matrix[i][j] < target) start = mid + 1;
            else if (matrix[i][j] > target) end = mid - 1;
            else return true;
        }

        return false;
    }

    private convertToCoordinates(idx: number, n: number): number[] {
        return [Math.floor(idx / n), idx % n];
    }
}
