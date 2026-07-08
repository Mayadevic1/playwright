let fruits=["Cherry","Apple","Orange"]
//console.log (fruits)
//console.log (fruits[0],fruits[1])
let students_data=[
    {
        student_id:10,
        student_name:"Maya"
    
    },{
       student_id:20,
        student_name:"Mimi" 
    }
]
//console.log(students_data)
//console.log(students_data[1])
//console.log(students_data[1].student_name)
//console.log(students_data[0].student_name,students_data[0].student_id) //very imp


//Advanced for Loop


//For loop with Arrays (Keywords "of" & "in") complexity of for loop is higher ( more steps = more time)
// to execute set of data by iterating it
let x=[1,2,3,4,5]
for (let n of x)
{
   // console.log(n)
}
let name = 'Maya'// string
for(let y of name)
(
   console.log(y)
)


// write a program to save names of 4 students in an array.
//print all the students name

let students = ['Maya','Devi','Lila','Nila']
for(let names of students)
{
    console.log(names)
}

//for-in loop is used to handle Json objects

let student =
{
    studnt_id:1,
    studnt_name:'Nana',
    studnt_class:'Btech'
}
for (let key in student)
{
    console.log(key)
   // console.log (student[key])
}
// in keyword is used as an inclusion operator

let patient = 
{
    patient_name :'Ravi',
    patient_id:123,
    patient_bldgrp: 'B'


}
let keys=Object.keys(patient)
console.log(keys[1])
console.log(patient[keys[1]])