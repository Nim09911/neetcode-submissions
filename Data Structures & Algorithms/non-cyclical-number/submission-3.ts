class Solution {
    /**
     * @param {number} n
     * @return {boolean}
     */
    isHappy(n: number): boolean {
        if(n == 0 || n == 1 || Math.log(n)%1 == 0) {
            return true
        }

        const visited = new Set()
        while(!visited.has(n)) {
            visited.add(n)
            n = this.squareSum(n)
            if (n === 1) {
                return true
            }
        }

        return false
    }

    squareSum(n: number): number {
        let digitSquareSum = 0
        while ( n > 0) {
            digitSquareSum += (n%10)**2
            n = Math.floor(n/10)
        }

        return digitSquareSum
    }
}
