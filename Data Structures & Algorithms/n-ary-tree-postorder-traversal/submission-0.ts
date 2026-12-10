/**
 * Definition for a binary tree node.
 * class Node {
 *     constructor(val = 0, children = []) {
 *         this.val = val;
 *         this.children = children;
 *     }
 * }
 */
class Solution {
    /**
     * @param {Node|null} root
     * @return {number[]}
     */
    postorder(root: Node | null | null): number[] {
        const list: number[] = []
        this.postOrderHelper(list, root)
        return list
    }

    private postOrderHelper(list: number[], root: Node | null) {
        if(root === null) {
            return
        }

        for(let i = 0; i < root.children.length; i++) {
            this.postOrderHelper(list, root.children[i])
        }
        list.push(root.val)
    }
}
