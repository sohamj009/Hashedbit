function correctfn(str,wrong,correct){
    let result = str.replace(wrong,correct);
    console.log(result);
}

let str="We will meeeeet tomorrow";
console.log(str);


correctfn(str,"meeeeet","meet");