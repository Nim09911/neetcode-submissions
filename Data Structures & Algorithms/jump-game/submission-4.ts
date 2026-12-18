class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    canJumpReccursive(nums: number[]): boolean {
        if(nums.length == 1) {
            return true
        }
        if(nums[0] >= nums.length) {
            return true
        }
        if(nums.length >  1 && nums[0] == 0) {
            return false
        }

        const recursiveArray = []
        const maxJumps = nums[0]
        for(let i = 0; i < maxJumps; i++) {
            recursiveArray.push(this.canJump(nums.slice(i+1)))
        }

        return recursiveArray.reduce((l,r) => l || r)
    }

    canJumpDP(nums: number[]): boolean {
        if(nums.length == 1) {
            return true
        }
        if(nums[0] >= nums.length) {
            return true
        }
        if(nums.length >  1 && nums[0] == 0) {
            return false
        }

        const memo = new Array(nums.length).fill(false)
        memo[nums.length-1] = true
        memo[nums.length-2] = nums[nums.length-2] > 0
        if(nums.length == 2) {
            return memo[0]
        }

        // length > 2
        for(let i = nums.length-3; i >= 0; i--) {
            if(i + nums[i] >= nums.length-1) {
                memo[i] = true
                continue
            }
            const jumpsToCheck = Math.min(nums.length-1, i + nums[i])
            for(let j = jumpsToCheck; j > i; j--) {
                if(memo[j]) {
                    memo[i] = true
                    break
                }
            }
        }

        return memo[0]
    }

    // greedy
    canJump(nums: number[]): boolean {
        let goal = nums.length-1;
        for(let i = nums.length-2; i >= 0; i--) {
            if(i + nums[i] >= goal) {
                goal = i
            }
        }
        return goal === 0
    }
}
