const a={
    name : 'Haris',
    age : 20,
};
let b=a;
console.log(a,b);

b={};//value
console.log(a,b);


b.age = 21;//reference
console.log(a,b);
// const keyword takes all the object as single one, so it not allows us to change it ex: a={}
//but the properties inside the const object can be changed normall