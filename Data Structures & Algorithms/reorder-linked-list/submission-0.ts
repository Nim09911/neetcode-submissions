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
     * @return {void}
     */
    reorderList(head: ListNode | null): void {
        // 1. find the middle of the list using fast and slow pointer
        // 2. reverse from mid to end
        // 3. merge both lists

        if(!head || !head.next) {
            return
        }

        // find mid
        let slow = head
        let fast = head.next

        while(fast && fast.next) {
            fast = fast.next.next
            slow = slow.next
        }

        // now reverse the list
        // slow is now curr
        let curr = slow.next
        slow.next = null
        let prev = null

        while(curr) {
            const next = curr.next
            curr.next = prev
            prev = curr
            curr = next
        }

        let curr1 = head
        let curr2 = prev // head from rev
        while(curr1 && curr2) {
            let next1 = curr1.next
            let next2 = curr2.next

            curr1.next = curr2
            curr2.next = next1

            curr1 = next1
            curr2 = next2
        }

    }
}
