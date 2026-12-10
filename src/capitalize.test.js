import { capitalize } from "./capitalize"

test('Capitalizes the first letter of the word', () => { 
    expect(capitalize("adorable")).toBe('Adorable'); 
    expect(capitalize("puppy")).toBe('Puppy'); 
    expect(capitalize("javascript")).toBe('Javascript');
    expect(capitalize("jest")).toBe('Jest');
    expect(capitalize("babel")).toBe('Babel')
})
