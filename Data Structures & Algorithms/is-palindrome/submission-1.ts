class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s: string): boolean {
        s = s.toLowerCase()
        let left = 0, right = s.length-1;
        
        while(left <= right) {
            const lChar = s[left]
            const rChar = s[right]

            if(!this.isAlphaNumeric(lChar)) {
                left += 1
                continue
            }

            if(!this.isAlphaNumeric(rChar)) {
                right -= 1
                continue
            }

            if(lChar != rChar) {
                return false
            }

            left += 1
            right -= 1
        }
        return true
    }

    isAlphaNumeric(c: string): boolean {
        return ((c >= 'a' && c <= 'z') || (c >= '0' && c <= '9'))
    }
}
