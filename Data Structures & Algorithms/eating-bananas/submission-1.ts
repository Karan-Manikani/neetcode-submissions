class Solution {
    /**
     * @param {number[]} piles
     * @param {number} h
     * @return {number}
     */
    minEatingSpeed(piles: number[], h: number): number {
        let largestPile = 0;
        for (const pile of piles) {
            largestPile = Math.max(largestPile, pile);
        }

        let low = 1;
        let high = largestPile;
        let eatingSpeed = largestPile;
        while (low <= high) {
            const mid = Math.floor((low + high) / 2);
            if (this.canFinishEatingBananas(mid, piles, h)) {
                high = mid - 1;
                eatingSpeed = Math.min(eatingSpeed, mid);
            } else {
                low = mid + 1;
            }
            
        }

        return eatingSpeed;
    }

    canFinishEatingBananas(eatingSpeed: number, piles: number[], h: number): boolean {
        let timeElapsed = 0;
        for (const pile of piles) {
            timeElapsed += Math.ceil(pile / eatingSpeed);
        }

        return timeElapsed <= h;
    }
}
