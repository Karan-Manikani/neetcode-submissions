class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    jump(nums: number[]): number {
        const dp = new Array<number>(nums.length).fill(0);
        for (let i = dp.length - 2; i >= 0; i--) {
            let minJumps = Infinity;
            for (let j = 1; j <= nums[i]; j++) {
                minJumps = Math.min(minJumps, i + j < dp.length ? dp[i + j] : dp[dp.length - 1]);
            }
            dp[i] = minJumps + 1;
        }

        return dp[0];
    }
}
