/**
 * Definition for a binary tree node.
 * function TreeNode(val) {
 *     this.val = val;
 *     this.left = this.right = null;
 * }
 */
class Solution {
    /**
     * @param {TreeNode} root
     * @param {TreeNode} p
     * @param {TreeNode} q
     * @return {TreeNode}
     */
    lowestCommonAncestor(root: TreeNode | null, p: TreeNode | null, q: TreeNode | null) {
        if (!root) return null;
        if (root.val === p.val) return p;
        if (root.val === q.val) return q;
        const leftAncestor = this.lowestCommonAncestor(root.left, p, q);
        const rightAncestor = this.lowestCommonAncestor(root.right, p, q);
        if (leftAncestor && rightAncestor) return root;
        if (leftAncestor) return leftAncestor;
        if (rightAncestor) return rightAncestor;

        return null;
    }
}
