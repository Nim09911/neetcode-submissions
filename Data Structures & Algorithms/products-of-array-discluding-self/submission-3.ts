class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums: number[]): number[] {
        const prefixProductArray = new Array(nums.length)
        let prefixProduct = 1
        
        // loop 1: find prefix product array
        for(let i = 0; i < nums.length; i++) {
            prefixProductArray[i] = prefixProduct
            prefixProduct *= nums[i]
        }

        const productExceptSelfArray = new Array(nums.length)
        let postfixProduct = 1
        
        // loop 2 find postfix product and multiply with prefix product
        for(let i = nums.length-1; i >= 0; i--) {
            productExceptSelfArray[i] = prefixProductArray[i] * postfixProduct
            postfixProduct *= nums[i]
        }


        return productExceptSelfArray
    }
}
