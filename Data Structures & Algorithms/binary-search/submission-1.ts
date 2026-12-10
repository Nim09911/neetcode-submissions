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
            const mid = nums[m]
            if(mid == target) {
                return m
            } else if (mid > target) {
                r = m-1
            } else {
                l = m+1
            }

            m = Math.floor((r-l)/2) + l
        }

        return -1
    }
}
