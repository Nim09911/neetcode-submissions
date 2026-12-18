class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    threeSum(nums: number[]): number[][] {
        const res = new Set<string>()

        nums.sort((a,b) => a-b)

        const countMap = new Map<number, number>()
        for(let num of nums) {
            countMap.set(num, (countMap.get(num) || 0) + 1)
        }

        for(let i = 0; i < nums.length; i++) {
            // if numbers > 0 then we can never get sum 0 with numbers ahead
            if (nums[i] > 0) break;
            countMap.set(nums[i], countMap.get(nums[i]) - 1)
            // now perform 2 sum problem on rest of the array
            for( let j = i+1; j < nums.length; j++) {

                const target = 0 - nums[i] - nums[j]
                countMap.set(nums[j], countMap.get(nums[j]) - 1)
                const targetCount = countMap.get(target) ?? 0
                if(targetCount > 0) {
                    res.add([nums[i], nums[j], target].sort().join(","))
                }
                
                countMap.set(nums[j], countMap.get(nums[j]) + 1)
            }
        }

        return Array.from(res).map((str) => str.split(",").map((int) => parseInt(int)))
    }
}
