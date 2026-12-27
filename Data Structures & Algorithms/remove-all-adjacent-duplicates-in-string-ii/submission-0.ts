class Solution {
    /**
     * @param {string} s
     * @param {number} k
     * @return {string}
     */
    removeDuplicates(s: string, k: number): string {
        const stack: [string, number][] = [];
        for (const char of s) {
            if (stack.length === 0) {
                stack.push([char, 1]);
                continue;
            }
            const topElement = stack[stack.length - 1];
            if (topElement[0] === char) {
                stack[stack.length - 1][1]++;
                if (stack[stack.length - 1][1] === k) stack.pop()
            } else {
                stack.push([char, 1]);
            }
        }

        return stack.map((item) => item[0].repeat(item[1])).join("");
    }
}
