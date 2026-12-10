class Solution {
    /**
     * @param {number} n
     * @return {number}
     */
    climbStairs(n: number): number {
        if(n == 1 || n == 2 ) {
            return n
        }

        const climbN = new Array(n+1).fill(0)
        climbN[1] = 1
        climbN[2] = 2

        for(let i = 3; i <= n; i++) {
            climbN[i] = (climbN[i-1] + climbN[i-2])
        }

        return climbN[n]
    }
}
