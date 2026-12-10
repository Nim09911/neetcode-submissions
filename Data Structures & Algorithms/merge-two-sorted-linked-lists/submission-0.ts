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
     * @param {ListNode} list1
     * @param {ListNode} list2
     * @return {ListNode}
     */
    mergeTwoLists(list1: ListNode | null, list2: ListNode | null): ListNode {
        let curr1 = list1
        let curr2 = list2
        let mergedHead = new ListNode(0, null)
        let merged = mergedHead

        while(curr1 && curr2) {
            if(curr1.val <= curr2.val) {
                merged.next = new ListNode(curr1.val, null)
                curr1 = curr1.next
            } else {
                merged.next = new ListNode(curr2.val, null)
                curr2 = curr2.next
            }
            merged = merged.next
        }

        while(curr1 && !curr2) {
            merged.next = new ListNode(curr1.val, null)
            curr1 = curr1.next
            merged = merged.next
        }
        
        while(!curr1 && curr2) {
            merged.next = new ListNode(curr2.val, null)
            curr2 = curr2.next
            merged = merged.next
        }

        return mergedHead.next
    }
}
