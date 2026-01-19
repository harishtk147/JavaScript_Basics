//object can be created without class in JS
// values can be in variables
let liquideTpye = "petrol , diesel";
let car={
    name : "Nexon",//key : value (pairs)
    brank : "Tata",
    fueltype : liquideTpye+" , ev",
    price : 15,
    OnRoadPrice(){
        return this.price +=10000;//here this.price refers that price of the specified object car
    }
};
console.log(car);
console.log (car.name);
console.log (car.brank);
console.log (car.fueltype);
console.log (car.price);
//to add elements
car['ModelYear'] = 2024;

//to delete elements
delete car.brank;

//to change to value 
car.ModelYear=2025;
console.log(car);
console.log(car.OnRoadPrice());// if any parameter is passed in this function call then this must not used

//'in' operator in object
console.log('price' in car);
console.log('brand' in car);

console.log("\n");
//'in' operator in for to print all the keys in object
for(key in car){
    console.log(key +':'+ car[key]);
}
