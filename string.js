//String Data Type
//It can be Double Quotes or Single Quotes
let intro = "hi this is harish";
let intro1 = 'hi "this" is harish';
console.log(intro,intro1);

console.log("\n");
//Using BackTick we can access both Single and Double Quotes
let para=`Harish said "HE is good boy", and said 'he is cricketer'`;
console.log(para);

console.log("\n");
//BackTick can evaluvate
let sum = `1+2 = ${1+2}`;
console.log(sum);

console.log("\n");
//Or
let a = `1+2 = ${intro1}`;
console.log(a);

console.log("\n");
//Not only for String we can use the Number also
let num = 123+321;
let b = `1+2 = ${num}`;
console.log(b);

console.log("\n");
//And for String within another String
let myName = 'Harish';
let profile = `My Name is ${myName}`;
console.log(profile);
