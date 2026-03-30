class Solution {
    /**
     * @param {character[][]} board
     * @return {boolean}
     */
    isValidSudoku(board) {
        let row = new Map()
        let col = new Map()
        let grid = new Map()

        for(let i=0; i<board.length; i++){
            for(let j=0; j<board[0].length; j++){
                const cell = board[i][j]
                
                if(cell == ".") continue

                if(row.get(i)?.has(cell) ||
                    
                    col.get(j)?.has(cell) ||
                    
                    grid
                    .get(`[${parseInt(i/3)}, ${parseInt(j/3)}]`)
                    ?.has(cell))
                    return false
                
                else{
                    row.set(i, new Set(row.get(i)).add(cell))

                    col.set(j, new Set(col.get(j)).add(cell))

                    grid
                    .set(`[${parseInt(i/3)}, ${parseInt(j/3)}]`, 
                        new Set(grid.get(`[${parseInt(i/3)}, ${parseInt(j/3)}]`))
                        .add(cell))
                }
            }
        }

        return true
    }
}
