class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums: number[], target: number): number[] {
        const hash : {[key: number]: number} = {}
        for(let i = 0; i < nums.length; i++) {
            const first = hash[target-nums[i]]
            if(first != undefined) {
                return [first, i]
            } else {
                hash[nums[i]] = i 
            }
        }
        return [0,0]
    }
}
