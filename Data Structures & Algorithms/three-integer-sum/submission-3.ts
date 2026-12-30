class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    threeSum(nums: number[]): number[][] {
        nums.sort((a, b) => a - b);
        const output: number[][] = [];
        let prev: number | null = null;
        for (let i = 0; i < nums.length - 2; i++) {
            if (nums[i] === prev) {
                continue;
            };
            let left = i + 1;
            let right = nums.length - 1;
            const target = 0 - nums[i];
            while (left < right) {
                const sum = nums[left] + nums[right];
                if (sum < target) {
                    let currentNum = nums[left];
                    while (nums[left] === currentNum) left++;
                } else if (target < sum) {
                    let currentNum = nums[right];
                    while (nums[right] === currentNum) right--;
                } else {
                    output.push([nums[i], nums[left], nums[right]]);
                    let currentNum = nums[left];
                    while (nums[left] === currentNum) left++;
                    currentNum = nums[right];
                    while (nums[left] === currentNum) left++;
                }
            }
            prev = nums[i];
        }

        return output;
    }
}

// [-2, 0, 0, 2, 2]
//  |      |  |