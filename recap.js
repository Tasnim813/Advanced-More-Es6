// var let const 
const tax=5000;
let eta=5
eta=2;


const student={name:'nayem',marks:25}
const friends=['abul','kabul','babul']
// default parametr
function add(num1,num2=0){

}
// template string
const daynamicText=`My Tax ${tax}  and marks ${student.marks*1.5} and friends ${friends[1]}`
console.log(daynamicText)

// arrow function
 const add2=(num1,num2)=>num1+num1;
 const tenTimes=x=>x*10;

//  spreed operators
const newFriends=[...friends,'tasnim','sanju']

// destructuring
const {marks}=student;
console.log(marks)