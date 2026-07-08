//define a function
//Accessing/invoking/calling should be done to execute the function
function fn1()
{
    //console.log("Function1 is Executing!")
}
fn1() // function accessing/calling
fn1()

//Parameterised Functions - functions that allows dynamic values to be passed into the functions and manuipulated

function greetings(name) //name is formal parameters here
{
    //console.log("Hello",name)
}
greetings("Maya")//Maya is actual parameters
greetings("Devi")

// write a function to find the sum of two dynamic numbers
function sum(n1,n2)
{
    console.log("Sum =",n1+n2)
}
sum(10,20)

//return keyword 
//take result from one function and use it in another place
function greet(x)
{
    console.log("Result of function is ")
    return x
}
let y=greet(10)
console.log(y)

// take a number from the user and check if the number is even
function isEven(p1)
{
    if(p1%2==0)
    {
        return p1
    }
    }
   let oddoreven= isEven(6)
   console.log(oddoreven,"is even")
