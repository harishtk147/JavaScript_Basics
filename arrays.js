//arrays
let vegs = new Array();// same as let vegs = [];
vegs = ['carrot','beetroot'];
console.log(vegs[0]);

//adding elements in array
vegs.push('pumkin');//add elements in the last of the array
vegs.unshift('beens');//add elements in the first of the array

console.log(vegs);

//to delete
vegs.pop();//delete the element from last 
vegs.shift();//delete the element from first
console.log(vegs);

for(veg of vegs){
    console.log(veg);
}