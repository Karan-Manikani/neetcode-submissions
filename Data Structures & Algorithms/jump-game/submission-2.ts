class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    canJump(nums: number[]): boolean {
        const dp = new Array<boolean>(nums.length).fill(false);
        dp[dp.length - 1] = true;
        for (let i = dp.length - 2; i >= 0; i--) {
            for (let j = 1; j <= nums[i]; j++) {
                if (i + j >= dp.length) break;
                if (dp[i + j]) {
                    dp[i] = true;
                    break;
                }
            }
        }

        return dp[0];
    }
}
