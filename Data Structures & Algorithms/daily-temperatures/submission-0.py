class Solution:
    def dailyTemperatures(self, temperatures: List[int]) -> List[int]:
        res = []
        stack = []

        for i in range(0, len(temperatures)):
            j = 0
            stack.clear()
            stack.extend(reversed(temperatures[i+1:]))

            while(len(stack) != 0):
                j += 1
                val = stack.pop()
                if(val > temperatures[i]):
                    break
                if(len(stack) == 0): 
                    j = 0
                
            res.append(j)

        return res
