class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number}
     */
    search(nums: number[], target: number): number {
        let l = 0
        let r = nums.length - 1
        let m = Math.floor((r-l)/2) + l
        
        while(l <= r) {
            let m = Math.floor((r-l)/2) + l
            if(nums[m] == target) {
                return m
            } else if (nums[m] > target) {
                r = m - 1
            } else {
                l = m + 1
            }
        }

        return -1
    }
}
