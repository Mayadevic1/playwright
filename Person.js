
export default class PersonDetails
{
    constructor(name,age)
    {
        this.name=name
        this.age=age
    }
    displayPersonDetails()
    {
console.log("Name:",this.name)
console.log("Age:",this.age)
    }
}
//module.exports=PersonDetails; // to export the Class
