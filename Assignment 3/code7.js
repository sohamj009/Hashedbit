const students = [
  { name: "Ram", scores: [80, 70, 60] },
  { name: "Mohan", scores: [80, 70, 90] },
  { name: "Sai", scores: [60, 70, 80] },
  { name: "Hemang", scores: [90, 90, 80, 80] },
];

let result = students.map(stud => {
  let total = stud.scores.reduce((sum, mark) => sum + mark, 0);
  let avg = total / stud.scores.length;

  return {
    name: stud.name,
    average: avg
  };
})

console.log(result);
