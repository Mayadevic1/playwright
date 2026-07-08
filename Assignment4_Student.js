export default class Student
{

    constructor(student_id,student_name,course)
    {
        this.student_id=student_id
        this.student_name=student_name
        this.course=course
    }
    displayDetails()
    {
        console.log(this.student_id)
        console.log(this.student_name)
        console.log(this.course)

    }
}
