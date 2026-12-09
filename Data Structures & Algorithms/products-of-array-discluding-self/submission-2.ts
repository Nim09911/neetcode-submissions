class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums: number[]): number[] {
        const prefixProductArray = [...nums]
        const postfixProductArray = [...nums]
        let prefixProduct = 1
        let postfixProduct = 1
        
        for(let i = 0; i < nums.length; i++) {
            prefixProductArray[i] = prefixProduct
            prefixProduct *= nums[i]

            postfixProductArray[nums.length-1-i] = postfixProduct
            postfixProduct *= nums[nums.length-1-i]
        }

        const productExceptSelfArray = new Array(nums.length)
        for(let i = 0; i < nums.length; i++) {
            productExceptSelfArray[i] = prefixProductArray[i] * postfixProductArray[i]
        }


        return productExceptSelfArray
    }
}
