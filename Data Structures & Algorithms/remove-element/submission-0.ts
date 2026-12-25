class Solution {
    /**
     * @param {number[]} nums
     * @param {number} val
     * @return {number}
     */
    removeElement(nums: number[], val: number): number {
        let left = 0;
        let right = nums.length - 1;
        while (nums[right] === val) right--;
        while (left < right) {
            if (nums[left] === val) {
                [nums[left], nums[right]] = [nums[right], nums[left]];
                while (nums[right] === val) right--;
            }
            left++;
        }

        return right + 1;
    }
}