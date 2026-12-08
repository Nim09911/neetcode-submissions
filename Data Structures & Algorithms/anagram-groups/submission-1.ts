class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs: string[]): string[][] {
        const encodedStringsHash = new Map<string, string[]>()
        const aOffset = 97

        for(let i = 0; i < strs.length; i++) {
            const encodedArray = new Array(26).fill(0)
            for(let j = 0; j < strs[i].length; j++) {
                encodedArray[strs[i].charCodeAt(j) - aOffset] += 1
            }
            const encodedString = encodedArray.join("#")
            if(encodedStringsHash.has(encodedString)) {
                const anagrams = encodedStringsHash.get(encodedString)
                anagrams.push(strs[i])
                encodedStringsHash.set(
                    encodedString,
                    anagrams
                )
            } else {
                encodedStringsHash.set(
                    encodedString,
                    [strs[i]]
                )
            }
            
        }
    
        return Array.from(encodedStringsHash.values())
    }
}
