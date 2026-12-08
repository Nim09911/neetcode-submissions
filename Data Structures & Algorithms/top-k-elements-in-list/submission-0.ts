class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums: number[], k: number): number[] {
        const map = new Map()
        for( let num of nums) {
            map.set(num, (map.get(num) ?? 0) + 1)
        }

        return Array.from(map.entries())
            .sort((a, b) => b[1] - a[1])
            .map((element) => element[0])
            .slice(0, k)
    }
}
