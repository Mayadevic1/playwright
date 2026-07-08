class Student1
{
// need to declare and define both the attributes in TypeScript
   student_name:string; // declaration
   student_ID:number;
    constructor(student_name:string,student_ID:number)
    {
        this.student_name=student_name // defining the attributes
        this.student_ID=student_ID
    }
    displayStudentDetails():void // void because nothing is returning here
    {
       // console.log("Name:",this.student_name,"ID:",this.student_ID)
    }
}
const s1 =new Student1("Ram",343)
s1.displayStudentDetails()

//Create a class "Employee with attributes empId, empName, salary . Write a function displaying the details with typescript
class Employee100
{
    empId:number;
    empName:string;
    salary:number;
    constructor(empId:number,empName:string,salary:number)
    {
        this.empId=empId
        this.empName=empName
        this.salary=salary
    }
    displayEmpDetails():void
    {
        console.log("Emp_ID:",this.empId,"Emp_Name:",this.empName,"Salary:",this.salary)
    }

}
const e11=new Employee100(111,"Kevin",1000)
e11.displayEmpDetails()