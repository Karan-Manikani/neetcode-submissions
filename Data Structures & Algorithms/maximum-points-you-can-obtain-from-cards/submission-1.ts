class Solution {
    /**
     * @param {number[]} cardPoints
     * @param {number} k
     * @return {number}
     */
    maxScore(cardPoints: number[], k: number): number {
        const total = cardPoints.reduce((x, y) => x + y, 0)
        if (k === cardPoints.length) return total;

        let left = 0;
        let windowTotal = 0;
        let lowestCardTotal = Infinity;
        let idealWindowLength = cardPoints.length - k - 1;
        for (let right = 0; right < cardPoints.length; right++) {
            windowTotal += cardPoints[right];
            if (right - left === idealWindowLength + 1) {
                windowTotal -= cardPoints[left];
                left++;
            }
            if (right - left === idealWindowLength) 
                lowestCardTotal = Math.min(windowTotal, lowestCardTotal);
        }

        return total - lowestCardTotal;
    }
}
