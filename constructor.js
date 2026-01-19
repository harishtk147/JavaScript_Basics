let a={
    name : 'Haris',
}
function User(a){
    this.name = a;
    this.age = function(){// functionn inside the constructor
        return 23;
    }
}

let Haris = new User('Haris');
let Siva = new User('Siva');
console.log(Haris);
console.log(Siva);

console.log(Haris.age());





function Add(){
    this.a=10;
    this.b=10;
    this.add=function(c){
        return this.a+this.b+c
    }
}
let sum=new Add();
console.log(sum.add(10));