class Solution {
    /**
     * @param {string[]} strs
     * @returns {string}
     */
    encode(strs: string[]): string {
        console.log(strs.length)
        if(strs.length === 0) {
            return "#\t#"
        }
        return strs.join("#\n#")
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str: string): string[] {
        console.log(str)
        if(str === "#\t#") {
            return []
        }
        return str.split("#\n#")
    }
}
