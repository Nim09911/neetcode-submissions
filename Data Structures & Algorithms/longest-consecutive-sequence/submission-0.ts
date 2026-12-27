class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums: number[]): number {
        nums = nums.sort((a,b) => a - b)
        let maxLen = 0
        let len = 1
        let i = 0
        while (i < nums.length) {
            let j = i+1
            while(j < nums.length && nums[i] === nums[j]) {
                j++
            }
            
            if(nums[j] - nums[i] === 1) {
                len += 1
            } else {
                len = 1
            }

            i = j
            maxLen = Math.max(maxLen, len)
        }

        return maxLen
    }
}
