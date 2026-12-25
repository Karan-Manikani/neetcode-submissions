class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isIsomorphic(s: string, t: string): boolean {
        if (s.length !== t.length) return false;
        const forwardMapping = new Map<string, string>();
        const reverseMapping = new Map<string, string>();
        for (let i = 0; i < s.length; i++) {
            const sChar = s[i].toLowerCase();
            const tChar = t[i].toLowerCase();
            if (forwardMapping.has(sChar) || reverseMapping.has(tChar)) {
                if (forwardMapping.get(sChar) !== tChar || reverseMapping.get(tChar) !== sChar) {
                    return false;
                }
            }
            forwardMapping.set(sChar, tChar);
            reverseMapping.set(tChar, sChar);
        }
        
        return true;
    }
}
