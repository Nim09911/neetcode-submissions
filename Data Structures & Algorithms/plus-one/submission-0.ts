class Solution {
    /**
     * @param {number[]} digits
     * @return {number[]}
     */
    plusOne(digits: number[]): number[] {
        return this.sumTwoNumbers(digits, [1])
    }

    sumTwoNumbers(num1: number[], num2: number[]): number[] {
        let place = 0
        let carry = 0
        
        let n = num1.length > num2.length ? num1.length : num2.length
        num2.unshift(...(new Array(n - num2.length).fill(0)))

        for(let i = n-1; i >= 0; i--) {
            const add = num1[i] + (num2[i] ?? 0) + carry
            num1[i] = add%10
            carry = Math.floor(add/10)
        }
        if(carry) {
            num1.unshift(carry)
        }
        return num1
    }
}
