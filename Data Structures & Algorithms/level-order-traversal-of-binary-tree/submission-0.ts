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
     * @return {number[][]}
     */
    levelOrder(root: TreeNode | null): number[][] {
        if(root === null) {
            return []
        }

        const levelOrder = []
        const queue = [root]

        while(queue.length) {
            const level = []
            let queueLength = queue.length
            while(queueLength) {
                const node = queue.shift()
                level.push(node.val)
                if(node.left !== null) {
                    queue.push(node.left)
                }
                if(node.right !== null) {
                    queue.push(node.right)
                }
                queueLength--
            }
            levelOrder.push(level)
        }

        return levelOrder

    }
}
