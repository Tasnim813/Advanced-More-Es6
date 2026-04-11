class Animal{
    constructor(name,age){
        this.name=name;
        this.age=age;

    }

     eat(){
        console.log(`${this.name} is eating`)
    }
}

class Dog extends Animal{
    constructor(name,breed,age){
        super(name,age)
   
        this.breed=breed;
      

    }
   

    bark(){
        console.log(`${this.name} is barking`)
    }
}
class Cat extends Animal{
    constructor(name,color,age){
    super(name,age)
        this.color=color;
 

    }
  
    bark(){
        console.log(`${this.name} is barking`)
    }
}

const dog1 =new Dog('coffe', 'Deshi', 3)
dog1.eat()
console.log(dog1)

const cat1 =new Cat('mew','ehiter',2)
console.log(cat1)
cat1.eat()