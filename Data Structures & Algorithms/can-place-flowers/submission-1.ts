class Solution {
    /**
     * @param {number[]} flowerbed
     * @param {number} n
     * @return {boolean}
     */
    canPlaceFlowers(flowerbed: number[], n: number): boolean {
        let flowersToPlace = n;
        for (let i = 0; i < flowerbed.length; i++) {
            if (flowerbed[i] === 1) {
                i++;
                continue;
            }
            const prevPlace = i !== 0 ? flowerbed[i - 1] : 0;
            const nextPlace = i !== flowerbed.length - 1 ? flowerbed[i + 1] : 0;
            if (prevPlace + nextPlace === 0) {
                flowersToPlace--;
                i++;
            }
        }

        return flowersToPlace <= 0
    }
}
