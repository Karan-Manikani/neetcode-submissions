class Solution {
    /**
     * @param {number} n
     * @return {number}
     */
    numSquares(n: number): number {
        const squares = [];
        for (let i = 1; i <= Math.sqrt(n); i++) {
            squares.push(i * i);
        }

        const dp = new Array<number>(n + 1).fill(0);
        
        // Base case initialisation
        for (let square of squares) {
            dp[square] = 1;
        }
        
        for (let i = 2; i < dp.length; i++) {
            dp[i] = Math.min(...squares.map((square) => square <= i ? 1 + dp[i - square] : Infinity));
        }
        
        return dp[n];
    }   
}