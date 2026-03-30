class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    maxArea(heights) {
        let max = 0, l = 0, r = heights.length-1

        while(l < r){
            let lh = heights[l]
            let rh = heights[r]

            if(Math.min(lh, rh)*(r-l) > max)
                max = Math.min(lh, rh)*(r-l)

            if(lh < rh) l++
            else r-- 
        }

        return max

    }
}
