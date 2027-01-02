class Solution {
    /**
     * @param {string} s
     * @return {number[]}
     */
    partitionLabels(s: string): number[] {
        const startToEndIdxs = this.computeStartToEndIdxs(s);
        const output: number[] = [];
        const currentInterval = [0, 0];
        for (const [start, end] of startToEndIdxs.values()) {
            if (currentInterval[1] >= start) {
                currentInterval[1] = Math.max(end, currentInterval[1]);
            } else {
                output.push(currentInterval[1] - currentInterval[0] + 1);
                currentInterval[0] = start;
                currentInterval[1] = end;
            }
        }
        output.push(currentInterval[1] - currentInterval[0] + 1);

        return output;
    }

    private computeStartToEndIdxs(s: string): Map<string, number[]> {
        const startToEndIdxs = new Map<string, number[]>();
        for (let i = 0; i < s.length; i++) {
            const char = s[i];
            if (!startToEndIdxs.has(char)) startToEndIdxs.set(char, [Infinity, -Infinity]);
            startToEndIdxs.get(char)[0] = Math.min(startToEndIdxs.get(char)[0], i);
            startToEndIdxs.get(char)[1] = Math.max(startToEndIdxs.get(char)[1], i);
        }

        return startToEndIdxs;
    }
}