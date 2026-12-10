class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s: string): boolean {
        const str = s.toLowerCase().replace(/[^a-z0-9]/g, "")
        for(let i = 0; i < str.length; i ++) {
            if(str[i] != str[str.length-1-i]) {
                return false
            }
        }
        return true
    }
}
