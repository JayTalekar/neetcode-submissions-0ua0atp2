class Solution {
    public int search(int[] nums, int target) {
        if (nums.length == 1){
            return nums[0] == target? 0 : -1;
        }

        int i = 0;
        int j = nums.length - 1;

        while(i < j){
            int mid = (i + j) / 2;
            if(nums[i] == target) return i;
            if(nums[j] == target) return j;

            if(target == nums[mid]){
                return mid;
            }else if (nums[mid] < target){
                i = mid + 1;
            }else{
                j = mid;
            }
        }

        return -1;
    }
}
