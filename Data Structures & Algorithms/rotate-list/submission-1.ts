/**
 * Definition for singly-linked list.
 * class ListNode {
 *     constructor(val = 0, next = null) {
 *         this.val = val;
 *         this.next = next;
 *     }
 * }
 */
class Solution {
    /**
     * @param {ListNode} head
     * @param {number} k
     * @return {ListNode}
     */
    rotateRight(head: ListNode | null, k: number): ListNode {
        let length = 0;
        let tempHead = head; 
        while (tempHead !== null) {
            length++;
            tempHead = tempHead.next;
        }
        k = k % length;
        let slow = head;
        let fast = head;
        for (let i = 0; i < k; i++) {
            fast = fast.next;
        }
        while (fast && fast.next) {
            slow = slow.next;
            fast = fast.next;
        }

        if (fast && slow) {
            fast.next = head;
            head = slow.next;
            slow.next = null;
        }

        return head;
    }
}
