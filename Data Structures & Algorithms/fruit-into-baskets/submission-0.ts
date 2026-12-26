class Solution {
    /**
     * @param {number[]} fruits
     * @return {number}
     */
    totalFruit(fruits: number[]): number {
        const fruitCount = new Map<number, number>();
        let maxFruits = 0;
        let left = 0;
        for (let right = 0; right < fruits.length; right++) {
            const currentFruit = fruits[right];
            if (!fruitCount.has(currentFruit)) fruitCount.set(currentFruit, 0);
            fruitCount.set(currentFruit, fruitCount.get(currentFruit) + 1);
            while (fruitCount.size > 2) {
                fruitCount.set(fruits[left], fruitCount.get(fruits[left]) - 1);
                if (fruitCount.get(fruits[left]) === 0) fruitCount.delete(fruits[left]);
                left++;
            }
            maxFruits = Math.max(maxFruits, right - left + 1);
        }

        return maxFruits;
    }
}
