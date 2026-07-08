//const PersonDetails=require("./Person") //"./other file_name")
import PersonDetails from "./Person.js"
class Employee extends PersonDetails
{
constructor(name,age,employer_name,e_id)
{
    super(name,age) //to override constructor
    this.employer_name=employer_name
    this.e_id=e_id
}
displayEmployeeDetails()
{
    console.log(this.name,this.age,this.employer_name,this.e_id)
}
}
const employee1=new Employee("Tanya","25","CTS","123")
employee1.displayEmployeeDetails()