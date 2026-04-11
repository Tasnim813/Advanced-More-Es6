const numbers=[4,5,26,93,525,52]
// let sum=0;
// for(const num of numbers){
//     sum=sum+num;
// }

const total=numbers.reduce((acc,curr)=>acc+curr)

console.log(total)