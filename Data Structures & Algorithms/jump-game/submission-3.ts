class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    canJump(nums: number[]): boolean {
        let end = nums.length - 1;
        for (let i = nums.length - 2; i >= 0; i--) {
            const canReachEnd = nums[i] + i >= end;
            if (canReachEnd) end = i;
        }

        return end === 0
    }
}
