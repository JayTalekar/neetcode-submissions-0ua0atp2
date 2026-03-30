class Solution:
    def searchMatrix(self, matrix: List[List[int]], target: int) -> bool:
        t, b = 0, len(matrix)-1
        c = 0

        while(t <= b):
            mid = (t + b) // 2
            if(target > matrix[mid][-1]): t = mid+1
            elif(target < matrix[mid][0]): b = mid-1
            else: break

        if not (t <= b):
            return False
        
        c = (t + b) // 2

        l, r = 0, len(matrix[0])-1
        while(l <= r):
            mid = (r + l) // 2
            if(matrix[c][mid] > target): r = mid-1 
            elif(matrix[c][mid] < target): l = mid+1
            else: return True
        
        return False
