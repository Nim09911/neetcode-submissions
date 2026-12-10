class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    missingNumber(nums: number[]): number {
        let sum = 0
        const n = nums.length
        for (const num of nums) {
            sum += num
        }

        return Math.floor((n+1)*n/2) - sum
    }
}
