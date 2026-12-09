class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums: number[]): number[] {
        let arrayProduct = 1
        let arrayZeroes = 0
        let nonZeroArrayProduct = 1
        for(let i = 0; i < nums.length; i++) {
            arrayProduct *= nums[i]
            if(nums[i] === 0) {
                arrayZeroes += 1
            }
            if(nums[i] != 0 && arrayZeroes <= 1){
                nonZeroArrayProduct *= nums[i]
            }
        }

        if(arrayZeroes > 1) {
            return new Array(nums.length).fill(0)
        }

        const productArray: number[] = [...nums]
        for(let i = 0; i < nums.length; i++) {
            if(productArray[i] !== 0) {
                productArray[i] = arrayProduct/productArray[i]
            } else {
                productArray[i] = nonZeroArrayProduct
            }
        }

        return productArray
    }
}
