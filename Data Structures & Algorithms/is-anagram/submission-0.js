class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        if(s.length !== t.length) return false
        const map = new Map()
        let i = 0;

        while(i < s.length){
            if(map.has(s[i])) map.set(s[i], map.get(s[i]) + 1)
            else map.set(s[i], 1)

            if(map.has(t[i])) map.set(t[i], map.get(t[i]) - 1)
            else map.set(t[i], -1)

            i++
        }
        let values = Array.from(map.values())
        for(let i in values){
            if(values[i] !== 0) return false
        }

        return true


    }
}
