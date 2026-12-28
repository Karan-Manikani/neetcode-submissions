class Solution {
    /**
     * @param {number} n
     * @return {string[]}
     */
    generateParenthesis(n: number): string[] {
        const output: string[] = [];
        this.generateParenthesesHelper(n, n - 1, n, ['('], output);
        return output;
    }

    private generateParenthesesHelper(n: number, numOpen: number, numClose: number, res: string[], output: string[]): void {
        if (numOpen === 0 && numClose === 0) {
            output.push(res.join(""));
            return;
        }
        if (numOpen > 0) {
            res.push("(");
            this.generateParenthesesHelper(n, numOpen - 1, numClose, res, output);
            res.pop();
        }
        if (numClose > 0 && numClose > numOpen) {
            res.push(')')
            this.generateParenthesesHelper(n, numOpen, numClose - 1, res, output);
            res.pop();
        }
    }
}
