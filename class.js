//class=> template
 
//object
class Player {
    constructor(name,age){
        this.name=name;
        this.age=age;
        this.location='Bangladesh';
        // console.log('Calling the constructor method',name)
    }
    goal(){
        console.log('score a goal')
    }
    getTeamName(){
        return 'borsha'
    }
}
const player1=new  Player('Tasnim',15);
const player2=new Player('Sabrina',16)
// player1.goal()

console.log(player1 instanceof Player)
console.log(player2)

