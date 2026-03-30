class Solution:
    def trap(self, height: List[int]) -> int:
        l, r = 0, len(height)-1
        lMax = height[l]
        rMax = height[r]

        capacity = 0

        while(l < r):
            if(height[l] <= height[r]):
                if(lMax > height[l]):
                    capacity += lMax - height[l]
                else: lMax = height[l]
                l+=1
            else:
                if(rMax > height[r]):
                    capacity += rMax - height[r]
                else: rMax = height[r]
                r-=1

        return capacity

