/*If age<13, "child"
if age between 13 and 19, "Teenager"
if age between 20 and 59, " Young"
Otherwise, "Senior citizen"
*/
let age3:number=61
if(age3>18)
{
    console.log("Is an adult!")
}
else{
    console.log("Is Minor")
}
if(age3<13)
{
    console.log("You are a child")
}
else if(age3 >=13 && age3<=19)
{
    console.log("You are a Teenager")
}
else if(age3 >=20 && age3<=59)
{
    console.log("You are Young")
}
else{
    console.log("Senior citizen")
}