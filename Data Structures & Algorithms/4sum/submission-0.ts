class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[][]}
     */
    fourSum(nums: number[], target: number): number[][] {
        nums.sort((a, b) => a - b);
        const output: number[][] = [];
        let prevI: number | null = null;
        for (let i = 0; i < nums.length - 3; i++) {
            if (prevI === nums[i]) continue;
            let prevJ: number | null = null;
            for (let j = i + 1; j < nums.length - 2; j++) {
                if (prevJ === nums[j]) continue;
                let left = j + 1;
                let right = nums.length - 1;
                const targetSum = target - nums[i] - nums[j];
                while (left < right) {
                    const sum = nums[left] + nums[right];
                    if (sum < targetSum) {
                        const currentNum = nums[left];
                        while (nums[left] === currentNum) left++;
                    }
                    else if (sum > targetSum) {
                        const currentNum = nums[right];
                        while (nums[right] === currentNum) right--;
                    }
                    else {
                        output.push([nums[i], nums[j], nums[left], nums[right]]);
                        const leftNum = nums[left];
                        while (nums[left] === leftNum) left++;
                        const rightNum = nums[right];
                        while (nums[right] === rightNum) right--;
                    }
                }
                prevJ = nums[j];
            }
            prevI = nums[i];
        }

        return output;
    }
}

// targetSum = target - i - j;
// [-3,0,1,2,3,3]
//   i   j l   r

// [[-3, 0, 3, 3], [-3, 1, 2, 3]]