class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s) {
        let stack = []

        for(let i=0; i<s.length; i++){
            if(s[i] == '(' || s[i] == '{' || s[i] == '[')
                stack.push(s[i])
            
            else{
                switch(s[i]){
                    case ')': if(stack.pop() != '(') return false
                                break
                    case '}': if(stack.pop() != '{') return false
                                break
                    case ']': if(stack.pop() != '[') return false
                                break

                    default: return false     
                }
            }
        }

        if(stack.length != 0 ) return false
        else return true
        
        
    }
}
