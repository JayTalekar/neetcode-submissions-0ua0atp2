class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        let p = 0, r = 1
        while(p < nums.length){
            if((nums[p] + nums[r]) == target) return [p, r]
            if(r >= nums.length-1) {
                p++
                r = p
            }
            r++
        }
    }
}
