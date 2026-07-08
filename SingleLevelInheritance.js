class Student
{
constructor(student_name,student_ID,student_div)
{
    this.student_name=student_name
    this.student_ID=student_ID
    this.student_div=student_div
}
displayDetails()
{
    console.log("Student Name:",this.student_name)
    console.log("Student ID:",this.student_ID)
    console.log("Student Division:",this.student_div)
}
}

class Grade extends Student
{
constructor(student_name,student_ID,student_div,student_grade)
{
    super(student_name,student_ID,student_div) //to access parent class's constructor
    this.student_grade=student_grade
}
displayDetails()
{
    super.displayDetails()
    console.log("Student Grade:",this.student_grade)
}
}
const G1=new Grade("Maya","123","Div 1","A")
G1.displayDetails()