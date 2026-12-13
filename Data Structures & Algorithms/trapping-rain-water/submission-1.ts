class Solution {
    /**
     * @param {number[]} height
     * @return {number}
     */
    trap(height: number[]): number {
        // Soln 1: find prefixMax and suffixMax array
        // trapped water at i is Math.min(prefixMax[i], suffixMax[i]) - height[i]

        // Soln 2: reduce prefixMaxArray space as we can find prefixMax
        // as we iterate over height[i] from left to right

        let prefixMax = height[0]

        const suffixMaxArray = Array(height.length).fill(0)
        let suffixMax = height[height.length-1]
     
        for(let i = height.length-1; i >= 0; i--) {
            suffixMax = Math.max(suffixMax, height[i])
            suffixMaxArray[i] = suffixMax
        }

        let trap = 0
        for(let i = 0; i < height.length; i++) {
            prefixMax = Math.max(prefixMax, height[i])
            trap += Math.min(prefixMax, suffixMaxArray[i]) - height[i]
        }

        return trap
    }
}
