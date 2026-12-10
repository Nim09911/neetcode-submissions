class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    missingNumber(nums: number[]): number {
        let missing = 0
        for(let i = 0; i < nums.length; i++) {
            missing += (i+1 - nums[i])
        }

        return missing
    }
}
