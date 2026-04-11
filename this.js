class vehicle{
    #tin;
    constructor(type,price,brand){
        this.type=type;
        this.price=price;
        this.brand=brand;
        this.#tin='54465fcgdr'

    }
    getThis(){
        console.log(this)
    }
    getTin(){
        return this.#tin;
    }
    getPrice(){
        return this.price;
    }

}

const car1=new vehicle('car',5000,'honda')
const car2=new vehicle('car',40000,'toyota')
// car1.getThis()
// console.log(car2.getPrice())


const student={
    name:'Rahul',
    score:1000,
    getScore:function(){
        console.log(this)
    },
    getScoreArrow: ()=>{
        console.log(this)

    }


}
student.getScore();
student.getScoreArrow();
console.log('ultimate this',this)