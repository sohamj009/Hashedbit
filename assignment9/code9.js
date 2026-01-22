// merge objects 

function mergeObjects(obj1, obj2) {
  return Object.assign({}, obj1, obj2);
}
console.log(
  mergeObjects(
    { name: "Soham", age: 22, occupation: "student" },
    { name: "Soham", age: 20, occupation: "SDE" } //overriding age and occupation
  )
);
