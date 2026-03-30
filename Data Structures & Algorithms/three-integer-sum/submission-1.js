class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    threeSum(nums) {
        let ans = []
        for(let i=0; i<nums.length; i++){
            let set = new Set()
            for(let j=i+1; j<nums.length; j++){
                let third = -(nums[i] + nums[j])
                
                if(set.has(third)){
                    ans.push(
                        [nums[i], nums[j], third]
                        .sort((a,b) => a-b)
                    )
                }

                set.add(nums[j])
            }
        }

        let set = new Set(ans.map(JSON.stringify))
        ans = Array.from(set).map(JSON.parse)
        return ans
    }
}
