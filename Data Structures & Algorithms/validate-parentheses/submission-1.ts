class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s: string): boolean {
        if(s.length % 2 == 1) {
            return false
        }
        const opening = ["(", "{", "["]
        const closing = [")", "}", "]"]
        const stack: string[] = []
    
        for(let i = 0; i < s.length; i++) {
            if(opening.includes(s[i])) {
                stack.push(s[i])
            } else if(closing.includes(s[i])) {
                if(!stack.length) {
                    return false
                }
                let popped = stack.pop()
                if(
                    (s[i] == ")" && popped != "(") ||
                    (s[i] == "}" && popped != "{") ||
                    (s[i] == "]" && popped != "[")
                ) {
                    return false
                }
            } else {
                return false
            }

        }

        if(stack.length != 0) {
            return false
        }

        return true
    }
}
