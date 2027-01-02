class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    lengthOfLongestSubstring(s: string): number {
        let maxLen = 0
        let l = 0
        const map = new Map<string, number>()
        

        for (let r = 0; r < s.length; r++) {
            if(map.has(s[r])) {
                l = Math.max(map.get(s[r]) + 1, l)
            }
            map.set(s[r], r)
            maxLen = Math.max(maxLen, r-l + 1)
        }

        return maxLen
         
    }
}
