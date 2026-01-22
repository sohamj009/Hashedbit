function countWords(paragraph) {
    let words = paragraph.trim().split(" ");
    return words.length;
}

let text = "JavaScript is very easy to learn and powerful";
console.log(countWords(text));