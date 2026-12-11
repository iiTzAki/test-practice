export function caesarCipher(sentence, shiftFactor) { 
    
    const characters = []
    for(let i = 0; i < sentence.length; i++) { 

        const charCode = sentence.charCodeAt(i)

        // Handles Upper Case letters 
        if (charCode >= 65 && charCode <= 90) {
            characters.push(uppercaseCalc(charCode, shiftFactor))
        } 
        // Handles Lower Case letters 
        else if (charCode >= 97 && charCode <= 122) {
            characters.push(lowercaseCalc(charCode, shiftFactor))
        } 
        // Other characters 
        else { 
            characters.push(String.fromCharCode(charCode))
        }

    }

    // Encrypt Sentence 
    return characters.join('')

}

const rangeCheck = (position, shiftFactor) => {   
    return ((position + shiftFactor) % 26 + 26) % 26 
}

const uppercaseCalc = (charCode, shiftFactor) => { 
    const position = charCode - 65  
    const result = rangeCheck(position, shiftFactor)
    return String.fromCharCode(result + 65) 
}

const lowercaseCalc = (charCode, shiftFactor) => { 
    const position = charCode - 97
    const result = rangeCheck(position, shiftFactor)
    return String.fromCharCode(result + 97)    
}