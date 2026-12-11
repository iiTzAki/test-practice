import { caesarCipher } from "./caesarCipher"

test('Every word is shifted by 3 factor', () => { 
    expect(caesarCipher('xyz', 3)).toBe('abc'); 
    expect(caesarCipher('HeLLo', 3)).toBe('KhOOr')
})

test('Test "Hello World!" string', () => { 
    expect(caesarCipher('Hello, World!', 3)).toBe('Khoor, Zruog!'); 
})

test('Negative Shift Value', () => { 
    expect(caesarCipher('Adorable', -1)).toBe('Zcnqzakd')
})