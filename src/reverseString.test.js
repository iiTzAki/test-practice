import { reverseString } from "./reverseString"

test("Reverses the given string", () => { 
    expect(reverseString('adorable')).toBe('elbaroda'); 
    expect(reverseString('jest')).toBe('tsej');
    expect(reverseString('radar')).toBe('radar');
    expect(reverseString('babel')).toBe('lebab'); 
})

