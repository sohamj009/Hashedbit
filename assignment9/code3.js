// Push then pop from an array

function modifyArray(arr) {
  arr.push(4);
  console.log("After Push:", arr);
  arr.pop();
  console.log("After Pop:", arr);
  return arr;
}
console.log(modifyArray([1, 2, 3]));