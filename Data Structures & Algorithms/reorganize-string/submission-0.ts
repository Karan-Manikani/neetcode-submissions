class Solution {
    /**
     * @param {string} s
     * @return {string}
     */
    reorganizeString(s: string): string {
        const freqs = new Map<string, number>();
        for (const char of s) {
            if (!freqs.has(char)) freqs.set(char, 0);
            freqs.set(char, freqs.get(char)! + 1);
        }

        const buckets: string[][] = Array.from({ length: s.length + 1 }, () => Array().fill([]));
        for (const [key, val] of freqs.entries()) {
            if (val > Math.ceil(s.length / 2)) return "";
            buckets[val].push(key);
        }

        const output: string[] = new Array<string>(s.length).fill("");
        let insertPtr = 0;
        for (let i = buckets.length - 1; i >= 0; i--) {
            while (buckets[i].length !== 0) {
                const char = buckets[i].pop()!;
                for (let j = 0; j < i; j++) {
                    output[insertPtr] = char;
                    insertPtr = insertPtr + 2;
                    if (insertPtr >= output.length) insertPtr = 1;
                }
            }
        }

        return output.join("");
    }
}

 