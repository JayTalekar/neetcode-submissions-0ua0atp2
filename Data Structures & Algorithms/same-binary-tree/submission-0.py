# Definition for a binary tree node.
# class TreeNode:
#     def __init__(self, val=0, left=None, right=None):
#         self.val = val
#         self.left = left
#         self.right = right

class Solution:
    def isSameTree(self, p: Optional[TreeNode], q: Optional[TreeNode]) -> bool:
        
        def dfs(a, b):
            if a == None and b == None: return True
            elif a == None or b == None: return False

            left = dfs(a.left, b.left)
            right = dfs(a.right, b.right)

            if left and right and a.val == b.val:
                return True
            else: return False

        return dfs(p, q)

