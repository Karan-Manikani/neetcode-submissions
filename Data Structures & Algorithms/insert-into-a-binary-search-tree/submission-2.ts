/**
 * Definition for a binary tree node.
 * class TreeNode {
 *     constructor(val = 0, left = null, right = null) {
 *         this.val = val;
 *         this.left = left;
 *         this.right = right;
 *     }
 * }
 */
class Solution {
    /**
     * @param {TreeNode} root
     * @param {number} val
     * @return {TreeNode}
     */
    insertIntoBST(root: TreeNode | null, val: number): TreeNode {
        const parentNode = this.findNearestNode(root, null, val);
        if (!parentNode) return new TreeNode(val);
        if (val < parentNode.val) parentNode.left = new TreeNode(val);
        else parentNode.right = new TreeNode(val);

        return root;
    }

    findNearestNode(root: TreeNode | null, prev: TreeNode | null, val: number): TreeNode | null {
        if (!root) return prev;

        return val > root.val
            ? this.findNearestNode(root.right, root, val)
            : this.findNearestNode(root.left, root, val);
    }
}
