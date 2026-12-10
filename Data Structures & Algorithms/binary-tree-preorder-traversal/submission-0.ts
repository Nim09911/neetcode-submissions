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
    preorderTraversal(root: TreeNode | null): number[] {
        const list: number[] = []
        this._preOrderHelper(list, root)
        return list
    }

    private _preOrderHelper(list: number[], root: TreeNode | null): void {
        if(root === null) {
            return
        }

        list.push(root.val)
        this._preOrderHelper(list, root.left)
        this._preOrderHelper(list, root.right)
    }
}