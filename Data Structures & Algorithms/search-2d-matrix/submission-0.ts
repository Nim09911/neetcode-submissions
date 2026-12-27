class Solution {
    /**
     * @param {number[][]} matrix
     * @param {number} target
     * @return {boolean}
     */
    searchMatrix(matrix: number[][], target: number): boolean {
        for(let i = 0; i < matrix.length; i++) {
            if(target >= matrix[i][0] && target <= matrix[i][matrix[i].length-1]) {
                return this.binarySearch(matrix[i], target)
            }
        }

        return false
    }

    binarySearch(row: number[], target: number): boolean {
        let l = 0
        let r = row.length - 1
        while(l <= r) {
            const m = Math.floor((r-l)/2) + l
            if(row[m] === target) {
                return true
            }
            else if(row[m] > target) {
                r = m-1
            } else {
                l = m+1
            }
        }

        return false
    }
}
