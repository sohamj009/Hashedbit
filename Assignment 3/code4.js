let str = process.argv[2];

let vowels=0;
let consonant=0;

str=str.toLowerCase();

for(let i=0; i<str.length; i++){
    let ch= str[i];
    if(ch>="a" && ch<="z"){
        if(ch=="a" || ch=="e" || ch=="i" ||ch=="o" || ch=="u"){
            vowels++;
        }
        else{
            consonant++;
        }
    }
}

console.log("String: ",str);
console.log("Vowels: ",vowels);
console.log("Consonant: ",consonant);