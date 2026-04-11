const student={
    name:'Tasnim',
    1:50,
    'home-address':'kochu-ket',
    marks:80,
}

// dot notation
const studentName=student.name;
// braket notation
const studentOne=student['name']

console.log(student['home-address'])


for(const key in student){
    const value=student[key]
}

const propName="marks"
console.log(student[propName])
