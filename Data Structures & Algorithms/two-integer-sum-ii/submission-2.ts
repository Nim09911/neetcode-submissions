class Solution {
    /**
     * @param {number[]} numbers
     * @param {number} target
     * @return {number[]}
     */
    twoSum(numbers: number[], target: number): number[] {
        let left = 0
        let right = numbers.length - 1
        while(left < right) {
            const sum = numbers[left] + numbers[right]
            if(sum === target) {
                return [left+1, right+1]
            }
            if(sum > target) {
                right -= 1
            } else {
                left += 1
            }
        }
        return [0,0]
    }
}
