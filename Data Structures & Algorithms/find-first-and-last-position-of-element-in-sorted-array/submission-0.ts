class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    searchRange(nums: number[], target: number): number[] {
        return [this.findBound(nums, target, "LOWER"), this.findBound(nums, target, "UPPER")];
    }

    private findBound(nums: number[], target: number, operationType: "LOWER" | "UPPER", ): number {
        let boundIdx = -1;
        let left = 0;
        let right = nums.length - 1;
        while (left <= right) {
            const mid = Math.floor((left + right) / 2);
            if (nums[mid] === target) {
                boundIdx = mid;
                if (operationType === "UPPER") left = mid + 1;
                if (operationType === "LOWER") right = mid - 1;
            } else if (nums[mid] < target) {
                left = mid + 1;
            } else {
                right = mid - 1;
            }
        }

        return boundIdx;
    }
}
