let salary = parseFloat(process.argv[2]);

function findTax(salary) {
    let tax = 0;

    if (salary > 0 && salary <= 500000) {
        tax = 0;
    } 
    else if (salary > 500000 && salary <= 1000000) {
        tax = salary * 0.10;
    } 
    else if (salary > 1000000 && salary <= 1500000) {
        tax = salary * 0.20;
    } 
    else if (salary > 1500000) {
        tax = salary * 0.30;
    } 
    else {
        return "Invalid salary";
    }

    return tax;
}

let result = findTax(salary);
console.log("Salary:", salary);
console.log("Tax:", result);