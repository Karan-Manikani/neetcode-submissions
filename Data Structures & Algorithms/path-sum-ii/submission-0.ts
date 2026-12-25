/**
 * class TreeNode {
 *     val: number;
 *     left: TreeNode | null;
 *     right: TreeNode | null;
 *     constructor(val = 0, left: TreeNode | null = null, right: TreeNode | null = null) {
 *         this.val = val;
 *         this.left = left;
 *         this.right = right;
 *     }
 * }
 */
class Solution {
    /**
     * @param {TreeNode | null} root
     * @param {number} targetSum
     * @return {number[][]}
     */
    pathSum(root: TreeNode | null, targetSum: number): number[][] {
        const output: number[][] = [];
        this.pathSumHelper(root, targetSum, [], 0, output);
        return output;
    }

    private pathSumHelper(root: TreeNode | null, targetSum: number, res: number[], resSum: number, output: number[][]) {
        if (!root) return;
        resSum += root.val;
        res.push(root.val);
        if (!root.left && !root.right && resSum === targetSum) {
            output.push([...res]);
            res.pop();
            return;
        }
        this.pathSumHelper(root.left, targetSum, res, resSum, output);
        this.pathSumHelper(root.right, targetSum, res, resSum, output);
        res.pop();
    }
}
