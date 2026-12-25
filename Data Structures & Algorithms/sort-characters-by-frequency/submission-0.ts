class Solution {
    /**
     * @param {string} s
     * @return {string}
     */
    frequencySort(s: string): string {
        const freqs = new Map<string, number>();
        for (const char of s) {
            if (!freqs.has(char)) freqs.set(char, 0);
            freqs.set(char, freqs.get(char)! + 1);
        }

        const freqBuckets: string[][] = Array.from({ length: s.length + 1 }, () => Array.from({ length: 0 }));
        for (const [key, val] of freqs.entries()) {
            freqBuckets[val].push(key);
        }

        const output: string[] = [];
        for (let i = freqBuckets.length - 1; i >= 0; i--) {
            const numTimesToPush = i;
            for (const item of freqBuckets[i]) {
                for (let j = 0; j < numTimesToPush; j++) {
                    output.push(item)
                }
            }
        }

        return output.join("");
    }
}