class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums: number[]): number[] {
        const prefixProductArray = [...nums]
        let prefixProduct = 1
        
        for(let i = 0; i < nums.length; i++) {
            prefixProductArray[i] = prefixProduct
            prefixProduct *= nums[i]
        }

        const postfixProductArray = [...nums]
        let postfixProduct = 1
        for(let i = nums.length-1; i >= 0; i--) {
            postfixProductArray[i] = postfixProduct
            postfixProduct *= nums[i]
        }

        const productExceptSelfArray = new Array(nums.length)
        for(let i = 0; i < nums.length; i++) {
            productExceptSelfArray[i] = prefixProductArray[i] * postfixProductArray[i]
        }


        return productExceptSelfArray
    }
}
