import { calculator } from "./calculator"

test('Add two numbers', () => { 
    expect(calculator.add(2, 2)).toBe(4);
    expect(calculator.add(100, 210)).toBe(310);
    expect(calculator.add(0, 1)).toBe(1)
})

test('Subtracts the num2 from num1', () => { 
    expect(calculator.subtract(2, 2)).toBe(0);
    expect(calculator.subtract(100, 21)).toBe(79);
    expect(calculator.subtract(0, 1)).toBe(-1);
})

test('Divides num1 by num2', () => { 
    expect(calculator.divide(100, 2)).toBe(50);
    expect(calculator.divide(0, 0)).toBe(Infinity);
    expect(calculator.divide(50, 7)).toBeCloseTo(7.14);
})

test('Multiplies num1 by num2', () => { 
    expect(calculator.multiply(2, 2)).toBe(4);
    expect(calculator.multiply(0, 0)).toBe(0);
    expect(calculator.multiply(9, 16)).toBe(144);
})