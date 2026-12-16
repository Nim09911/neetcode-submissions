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
     * @return {boolean}
     */
    isValidBST(root: TreeNode | null): boolean {
        return this._isValidBSTHelper(root, -Infinity, Infinity)
    }

    _isValidBSTHelper(root: TreeNode | null, min: number, max: number){
        if(root === null) {
            return true
        }

        if(root.val <= min || root.val >= max) {
            return false
        }

        return this._isValidBSTHelper(root.left, min, root.val) &&
            this._isValidBSTHelper(root.right, root.val, max)
    }
}
