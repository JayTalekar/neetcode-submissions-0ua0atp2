class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s) {
        let str = s.replaceAll(" ", "")
                    .replace(/\W/g, '')
                    .toLowerCase()

        let i = 0, j = str.length-1

        console.log(str)
        while(i <= j){
            if(str[i] !== str[j]) return false
            i++
            j--
        }

        return true
    }
}
