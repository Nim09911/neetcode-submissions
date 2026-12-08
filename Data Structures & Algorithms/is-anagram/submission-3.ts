class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s: string, t: string): boolean {
        if(s.length != t.length) {
            return false
        }

        const aOffset = 97
        const arr = new Array(26).fill(0)

        for(let i = 0; i < s.length; i++) {
            const snum = s.charCodeAt(i) - aOffset
            const tnum = t.charCodeAt(i) - aOffset

            arr[snum] = arr[snum] + 1
            arr[tnum] = arr[tnum] - 1
        }

        for(let i = 0; i < 26; i++) {
            if(arr[i] != 0) {
                return false
            }
        }

        return true
    }
}
