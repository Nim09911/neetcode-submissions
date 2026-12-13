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
     * @param {number} n
     * @return {ListNode}
     */
    removeNthFromEnd(head: ListNode | null, n: number): ListNode {
        let slow = head
        let fast = head
        
        // go to nth node froms start
        for(let i = 0; i < n; i++) {
            fast = fast.next
        }

        // single node
        if(!fast) {
            return head.next
        }

        // go to second last node
        while(fast.next) {
            fast = fast.next
            slow = slow.next
        }

        // we are now one behind now we want to remove
        slow.next = slow.next.next
        return head;
    }
}
