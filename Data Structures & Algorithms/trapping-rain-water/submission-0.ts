class Solution {
    /**
     * @param {number[]} height
     * @return {number}
     */
    trap(height: number[]): number {
        // trapped water at i is min(leftMax, rightMax) - height[i]
        // find prefixMax and suffixMax array

        const prefixMaxArray = Array(height.length).fill(0)
        let prefixMax = height[0]

        for(let i = 0; i < height.length; i++) {
            prefixMax = Math.max(prefixMax, height[i])
            prefixMaxArray[i] = prefixMax
        }

        const suffixMaxArray = Array(height.length).fill(0)
        let suffixMax = height[height.length-1]
     
        for(let i = height.length-1; i >= 0; i--) {
            suffixMax = Math.max(suffixMax, height[i])
            suffixMaxArray[i] = suffixMax
        }

        let trap = 0
        for(let i = 0; i < height.length; i++) {
            trap += Math.min(prefixMaxArray[i], suffixMaxArray[i]) - height[i]
        }

        return trap
    }
}
