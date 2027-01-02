class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    maxSubarraySumCircular(nums: number[]): number {
        if (nums.length === 0) return 0;
        const arraySum = nums.reduce((acc, cur) => acc += cur, 0);
        let largestSum: number = -Infinity;
        let smallestSum: number = Infinity;
        let currentLargestSum: number | null = null;
        let currentSmallestSum: number | null = null;
        for (const num of nums) {
            currentLargestSum = currentLargestSum !== null ? Math.max(num, currentLargestSum + num) : num;
            currentSmallestSum = currentSmallestSum !== null ? Math.min(num, currentSmallestSum + num) : num;
            largestSum = Math.max(largestSum, currentLargestSum);
            smallestSum = Math.min(smallestSum, currentSmallestSum);
        }

        return Math.max(largestSum, arraySum === smallestSum ? -Infinity : arraySum - smallestSum);
    }
}