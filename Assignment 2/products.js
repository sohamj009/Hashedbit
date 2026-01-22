let n1 = parseInt(process.argv[2]);
let n2 = parseInt(process.argv[3]);

let result= sumofproducts(n1,n2)

function sumofproducts(n1,n2){
    let sum=0;

    while(n1>0 || n2>0){
        let d1= n1%10;
        let d2= n2%10;

        console.log("( ",d1," * ",d2," )");
        sum += d1*d2;
        
        n1=Math.floor(n1/10);
        n2=Math.floor(n2/10);
    }

    return sum;
}

console.log("Sum of products:", result);