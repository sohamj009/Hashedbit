let input = "Hello";
console.log(input);

let output = reverseString(input);
console.log(output);

function reverseString(str) {
    return str.split("").reverse().join("");
}