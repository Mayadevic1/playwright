import Student from "./Assignment4_Student.js"
class College extends Student
{
    constructor(College_name,student_id,student_name,course)
    {
super(student_id,student_name,course)
this.College_name=College_name

    }

    //Overriding display function
    displayDetails()
    {
        console.log("College Name:",this.College_name)
        console.log("Student_id:",this.student_id)
        console.log("student_name:",this.student_name)
        console.log("Course:",this.course)

    }
}
const student1=new College("FISAT","413","Devi","BTech")
student1.displayDetails();