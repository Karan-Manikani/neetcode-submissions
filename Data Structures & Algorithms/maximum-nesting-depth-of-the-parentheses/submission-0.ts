class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    maxDepth(s: string): number {
        const stack: string[] = [];
        let maxStackDepth = 0;
        for (const char of s) {
            if (char === "(") stack.push(char);
            else if (char === ")") stack.pop()!;
            else continue;
            maxStackDepth = Math.max(maxStackDepth, stack.length);
        }
        
        return maxStackDepth;
    }
}
