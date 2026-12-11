import { analyzeArray } from "./analyzeArray"

test('Process operations on the given array', () => { 
    expect(analyzeArray([1,8,3,4,2,6])).toEqual({ 
        average: 4, 
        min: 1, 
        max: 8, 
        length: 6
    }); 
    expect(analyzeArray([24, 84, 12, 45, 10])).toEqual({ 
        average: 35,
        min: 10, 
        max: 84, 
        length: 5
    })
})