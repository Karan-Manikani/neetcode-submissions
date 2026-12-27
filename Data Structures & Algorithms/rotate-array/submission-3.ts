class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {void} Do not return anything, modify nums in-place instead.
     */
    rotate(nums: number[], k: number): void {
        k = k % nums.length;
        this.reverse(nums);
        this.reverse(nums, 0, k - 1);
        this.reverse(nums, k, nums.length - 1);
    }

    private reverse(array: number[], start: number = 0, end: number = array.length - 1): void {
        while (start < end) {
            [array[start], array[end]] = [array[end], array[start]]
            start++;
            end--;
        }
    }
}