class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs: string[]): string[][] {
        const sortedStringsHash = new Map<string, string[]>()
        for(const str of strs) {
            const sortedString = str.split("").sort().join("")
            const sortedStringsHashValue = sortedStringsHash.get(sortedString)
            if(sortedStringsHashValue) {
                sortedStringsHashValue.push(str)
            } else {
                sortedStringsHash.set(sortedString, [str])
            }
        }

        return Array.from(sortedStringsHash.values())
    }
}
