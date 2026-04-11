const students=[
    {id:1,name:'Tasnim',marks:45},
    {id:2,name:'jasnim',marks:85},
    {id:3,name:'uasnim',marks:95},
    {id:4,name:'sasnim',marks:75},
    
]

const names=students.map(student=> student.name)
console.log(names)

const goodStudents=students.filter(student=>student.marks>80)
const goodStudent=students.find(student=>student.marks>80)
console.log(goodStudents)
console.log(goodStudent)