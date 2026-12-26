class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    maxDepth(s: string): number {
        let stackDepth = 0;
        let maxStackDepth = 0;
        for (const char of s) {
            if (char === "(") stackDepth++;
            else if (char === ")") stackDepth--;
            maxStackDepth = Math.max(maxStackDepth, stackDepth);
        }
        
        return maxStackDepth;
    }
}
