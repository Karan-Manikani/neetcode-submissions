// class Node {
//   constructor(val, next = null, random = null) {
//       this.val = val;
//       this.next = next;
//       this.random = random;
//   }
// }

class Solution {
    /**
     * @param {Node} head
     * @return {Node}
     */
    copyRandomList(head: Node | null): Node {
        const oldToNew = new Map<Node, Node>();
        let current = head;
        while (current) {
            oldToNew.set(current, new Node(current.val));
            current = current.next;
        }
        current = head;
        while (current) {
            oldToNew.get(current).next = oldToNew.get(current.next) ?? null;
            oldToNew.get(current).random = oldToNew.get(current.random) ?? null;
            current = current.next;
        }

        return oldToNew.get(head) ?? null;
    }
}
