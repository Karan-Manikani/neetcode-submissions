class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {boolean}
     */
    containsNearbyDuplicate(nums: number[], k: number): boolean {
        const visited = new Map<number, number>();
        for (let i = 0; i < nums.length; i++) {
            const num = nums[i];
            if (!visited.has(num)) visited.set(num, i);
            else {
                if (Math.abs(i - visited.get(num)!) <= k) return true;
                visited.set(num, i);
            }
        }

        return false;
    }
}
