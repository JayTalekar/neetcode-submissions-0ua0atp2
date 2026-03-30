class Solution:
    def searchMatrix(self, matrix: List[List[int]], target: int) -> bool:
        l, r = 0, len(matrix[0])-1
        c = 0

        while(c < len(matrix)):
            if(matrix[c][l] <= target and target <= matrix[c][r]):
                while(l <= r):
                    mid = l + ((r - l) // 2)
                    if(matrix[c][mid] == target): return True
                    elif(matrix[c][mid] < target): l = mid+1
                    else: r = mid-1
            # elif(target < matrix[c][l]): c-=1
            # else: c+=1
            else: c+=1
        
        return False
