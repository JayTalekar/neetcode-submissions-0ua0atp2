class Solution:
    def trap(self, height: List[int]) -> int:
        leftMax = []
        rightMax = []
        maxi = 0
        for h in height:
            leftMax.append(maxi)
            maxi = max(maxi, h)
        
        maxi = 0
        for i in range(len(height)-1, -1, -1):
            rightMax.insert(0, maxi)
            maxi = max(maxi, height[i])

        capacity = 0
        for i in range(0, len(height)):
            if min(leftMax[i], rightMax[i]) > height[i]:
                capacity += min(leftMax[i], rightMax[i]) - height[i]

        return capacity