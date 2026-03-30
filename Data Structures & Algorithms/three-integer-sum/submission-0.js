class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    threeSum(nums) {
        let ans = []
        for(let i=0; i<nums.length; i++){
            for(let j=i+1; j<nums.length; j++){
                for(let k=j+1; k<nums.length; k++){
                    if(nums[i] + nums[j] + nums[k] == 0){
                        ans.push(
                            [nums[i], nums[j], nums[k]]
                            .sort((a,b)=>a-b)
                        )
                    }
                }
            }
        }

        let set = new Set(ans.map(JSON.stringify))
        ans = Array.from(set).map(JSON.parse)
        return ans
    }
}
