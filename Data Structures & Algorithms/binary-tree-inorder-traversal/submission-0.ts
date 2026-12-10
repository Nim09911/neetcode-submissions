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
    inorderTraversal(root: TreeNode | null): number[] {
        const list: number[] = []
        this._inOrderHelper(list, root)
        return list
    }

    _inOrderHelper(list: number[], root: TreeNode | null): void {
        if(root == null) {
            return
        }
        // get inorder traversal of all nodes on left of roo
        this._inOrderHelper(list, root.left)
        // now append root in list
        list.push(root.val)
        // not get inorder traveral of all nodes on right of root
        this._inOrderHelper(list, root.right)
    }
}
