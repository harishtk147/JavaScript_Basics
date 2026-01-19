let isAdult;
let age=15;
if(age>18){
    isAdult = true;
}else{
    isAdult = false;
}
console.log(isAdult);

//another example
if(age>18) console.log(age," is Adult");
else console.log(age," is not Adult");


//conditional operator
console.log((age>18) ? "Adult" : "Not Adult");