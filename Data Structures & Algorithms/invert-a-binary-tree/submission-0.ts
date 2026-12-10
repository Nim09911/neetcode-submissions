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
     * @return {TreeNode}
     */
    invertTree(root: TreeNode | null): TreeNode {
        this.invertHelper(root)
        return root
    }

    private invertHelper(root: TreeNode | null): void {
        if(root === null) {
            return
        }

        this.invertHelper(root.left)
        this.invertHelper(root.right)

        const temp = root.left
        root.left = root.right
        root.right = temp
    }
}
