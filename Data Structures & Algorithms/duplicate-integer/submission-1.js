class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        const set = new Set();
        let left = 0, right = nums.length-1;

        while(left < right){
            
            if(set.has(nums[left])) return true 
            else set.add(nums[left])

            if(set.has(nums[right])) return true
            else set.add(nums[right])

            left++
            right--
        }

        return false
    }
}
