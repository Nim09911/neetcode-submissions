class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s: string, t: string): boolean {
        const slen = s.length
        const tlen = t.length

        if(slen != tlen) {
            return false
        }

        const shash: {[key: string]: number} = {}
        const thash: {[key: string]: number} = {}

        for(let i = 0; i < slen; i++) {
            shash[s[i]] = (shash[s[i]] ?? 0) + 1;
            thash[t[i]] = (thash[t[i]] ?? 0) + 1;
        }

        for(const key in shash) {
            if(shash[key] !== thash[key]) {
                return false
            }
        }

        return true
    }
}
