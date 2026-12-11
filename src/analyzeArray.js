export function analyzeArray(arr) { 

    const object = {
        average: findAverage(arr), 
        min: Math.min(...arr),
        max: Math.max(...arr), 
        length: arr.length
    }
    return object

}

const findAverage = (arr) => { 
    return arr.reduce((prev, curr) => { 
        return prev + curr
    }, 0) / arr.length
}
