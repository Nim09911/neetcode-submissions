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
     * @return {boolean}
     */
    hasCycle(head: ListNode | null): boolean {
        if(head == null || head.next == null) {
            return false
        }

        let slow = head.next
        let fast = head.next.next

        while(fast != null) {
            if(slow == fast) {
                return true
            }

            slow = slow.next
            if(fast.next) {
                fast = fast.next.next
            } else {
                return false
            }
        }

        return false
    }
}
