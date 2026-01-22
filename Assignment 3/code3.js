let str = "INDIA";
console.log(str);

let arr= str.split("");

arr.splice(3,0,"O","N","E","S");

let result=arr.join("");
console.log(result);