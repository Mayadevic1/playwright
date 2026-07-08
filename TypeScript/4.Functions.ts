// IMP
// Syntax  : function functionname():datatype{statements}
// void,any,undefined if nothing is returned

function fn():void // datatype of the value which is getting returned from the function
{
    console.log("Function is Executing!")
}
fn()


//for function with parameters, need to provide the datatype of parameters also
function sum1(a1:number,b1:any):number //function return data type (number) is not mandatory
{
    return a1+b1
}
//console.log(sum1(10,"m20"))
// any data type- result will be 'any' even if we specify the return as number (any will override)

/*datatype mandatory scenarios- 
for parameters/variables-mandatory
conditional statement/loops(syntax) - not manadatory
function return datatype- not manadatory
function parameters-mandatory
*/

//calculator function with 3 parameters and returning the result of all the 
//4 arithematic operators (add,sub,mul,div)

function calc(n1:number,n2:number,n3:number):number
{
  let add= n1+n2+n3
  let sub=n1-n2-n3
  let div=n1/n2/n3
  let mul=n1*n2*n3

  console.log("Addition",add)
  console.log("Subtraction",sub)
  console.log("Division",div)
  console.log("Multiplication",mul)
  return{add,sub,div,mul}
}
calc(1,2,3)