const sumAll = function(a, b) {
    let sum = 0;

    if ((!Number.isInteger(a) || a <= 0) || (!Number.isInteger(b) || b <= 0 )) {
        return "ERROR"
    }

    let min = Math.min(a, b)
    let max = Math.max(a, b)

    for (let i = min; i <= max; i++) {
        
        sum += i;
    }

    return sum
};

// Do not edit below this line
module.exports = sumAll;
