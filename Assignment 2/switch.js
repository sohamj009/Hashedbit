let a = parseFloat(process.argv[2]);
let b = parseFloat(process.argv[3]);
let operation = process.argv[4];

function calculate(a, b, operation) {
    switch (operation) {
        case "add":
            return a + b;

        case "subtract":
            return a - b;

        case "multiply":
            return a * b;

        case "divide":
            return a / b;

        default:
            return "Invalid Operation";
    }
}

let result = calculate(a, b, operation);
console.log("Result:", result);
