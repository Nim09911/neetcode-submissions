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
    postorderTraversal(root: TreeNode | null): number[] {
        const list: number[] = []
        this._postOrderHelper(list, root)
        return list
    }

    private _postOrderHelper(list: number[], root: TreeNode | null): void {
        if(root === null) {
            return
        }

        this._postOrderHelper(list, root.left)
        this._postOrderHelper(list, root.right)
        list.push(root.val)
    }
}
