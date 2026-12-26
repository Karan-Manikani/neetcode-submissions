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
     * @return {number[]}
     */
    rightSideView(root: TreeNode | null): number[] {
        if (!root) return [];
        const queue: TreeNode[] = [root];
        const output: number[] = [];
        let head = 0;
        while (this.getQueueLength(head, queue) !== 0) {
            const queueLength = this.getQueueLength(head, queue);
            output.push(queue[queue.length - 1].val);
            for (let i = 0; i < queueLength; i++) {
                const currentNode = queue[head++]!;
                if (currentNode.left) queue.push(currentNode.left);
                if (currentNode.right) queue.push(currentNode.right);
            }
        }

        return output;
    }

    getQueueLength(head: number, queue: TreeNode[]): number {
        return queue.length - head;
    }
}
