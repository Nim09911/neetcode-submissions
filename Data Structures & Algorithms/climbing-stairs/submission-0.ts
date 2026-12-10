class Solution {
    /**
     * @param {number} n
     * @return {number}
     */
    climbStairs(n: number): number {
        const climbN = [0, 1, 2]
        if(n == 1 || n == 2 ) {
            return climbN[n]
        }

        for(let i = 3; i <= n; i++) {
            climbN.push(climbN[i-1] + climbN[i-2])
        }

        return climbN[n]
    }
}
