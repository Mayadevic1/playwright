/*Syncronous code
function sum(a,b)
{
    return a+b
}
function display()
{
let s=sum(1,2)
console.log("Sum:",s)
}
display()
*/

//Asyncronous (Faster execution & perform any kind of actions)

async function sum(a,b)
{
    return a+b
}
async function display()
{
 let s= await sum(1,2)
console.log("Sum:",s)
}
//display()

//Create 2 asychronous functions returning name, age. 
//Display the details received with the help of another asynchronous function

async function name(n)
{
return n
}
async function age(a)
{
return a
}
async function display2()
{
    let n= await name("Mae")
    let a= await age("8")
    console.log("Name:",n," Age:",a)

}
display2()