class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums: number[], target: number): number[] {
        const hash = new Map()
        for(let i = 0; i < nums.length; i++) {
            const first = hash.get(target-nums[i])
            if(first != undefined) {
                return [first, i]
            } else {
                hash.set(nums[i], i) 
            }
        }
        return [0,0]
    }
}
