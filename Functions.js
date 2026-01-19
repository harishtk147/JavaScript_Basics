//function for addition
function add(a,b=3){
    let c=(a+b);
    return c;
}
console.log(add(2,3));
console.log(add(2));

console.log("\n");
//to find odd or even number
function odd(x){
    if(x%2 == 1) return 'odd';
    return'even';
}
console.log(odd(2));
console.log(odd(14));
console.log(odd(21345));
console.log(odd(7653));
// we can store the entire function in the variable and it is called using variableName(parameter).


console.log("\n");
//function using arrow (function in one line)(Name less functions)
let OddOrEven = (q) => (q%2==0)?"Even":"Odd";
console.log(OddOrEven(5));
console.log(OddOrEven(6324));
console.log(OddOrEven(321456));
console.log(OddOrEven(1234567));


console.log("\n");
// another function as a parameter (call back)
function operation(op,s,t){
     return op(s,t);
}
let sum = (u,v) => v+u;
function sub(u,v){
    return v-u;
}

console.log(operation(sum,2,3));
console.log(operation(sub,2,3));