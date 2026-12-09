class Solution {
    /**
     * @param {number} n
     * @return {boolean}
     */
    isHappy(n: number): boolean {
        if(n == 0 || n == 1 || Math.log(n)%1 == 0) {
            return true
        }
        let digitSquareSum = this.squareSum(n)
        if(digitSquareSum === 1) {
            return true
        }

                const seenArray = [digitSquareSum]
        while(true) {
            digitSquareSum = this.squareSum(digitSquareSum)
            if (digitSquareSum == 1) {
                return true
            } else if(seenArray.includes(digitSquareSum)) {
                return false
            } else {
                seenArray.push(digitSquareSum)
            }
        }
    }

    squareSum(n: number): number {
        let digitSquareSum = 0
        while ( n / 10 !== 0) {
            digitSquareSum += (n%10)**2
            n = Math.floor(n/10)
        }

        return digitSquareSum
    }
}
