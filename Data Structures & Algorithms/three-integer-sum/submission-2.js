class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    threeSum(nums) {
        nums = nums.sort((a,b) => a-b)
        let a = 0, b = a + 1, c = nums.length - 1
        let ans = []

        for(;a<nums.length;a++){
            if(nums[a] > 0) break
            if (a > 0 && nums[a] === nums[a - 1]) continue;

            b = a+1
            c = nums.length-1

            while(b < c){
                if(nums[a] + nums[b] + nums[c] > 0) c--
                else if(nums[a] + nums[b] + nums[c] < 0) b++
                else{
                    ans.push([nums[a], nums[b], nums[c]])
                    b++
                    c--
                    while(b < c && nums[b-1] == nums[b]) b++
                    while(b < c && nums[c] == nums[c+1]) c--
                }
            }
        }

        return ans
    }
}
