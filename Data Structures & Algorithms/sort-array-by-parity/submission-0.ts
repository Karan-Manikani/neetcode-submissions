class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    sortArrayByParity(nums: number[]): number[] {
        let even = 0;
        while (nums[even] % 2 === 0) even++;
        let idx = even + 1;
        while (idx < nums.length) {
            if (nums[idx] % 2 === 0) {
                [nums[even], nums[idx]] = [nums[idx], nums[even]]
                even++;
            }
            idx++;
        }

        return nums;

    }
}