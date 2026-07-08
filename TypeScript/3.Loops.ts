for(let i=1;i<=10;i++)
{
   // console.log(i)
}
let fruitss:string[]=["Apple","Orange","Kiwi"]
//console.log("Fruits:",fruitss)
//console.log("Fruit1:",fruitss[0])
for(const fruit of fruitss) // traverse through array
{
   // console.log(fruit)
}

// create a JSON object and display its details using for in

let employee:object= //object is the datatype for JSON objects, cannot traverse through the object
{
    emp_id:1,
    emp_name:'Ebi',
    emp_section:'Packing'
}
// both for of and for in specifies the value of array or JSON objects
for(const[key,value] of Object.entries(employee)) // Object.entries is a built-in function to traverse by converrting object into array of 'key-value' pairs
{
    console.log(key,value)
}


for (let key in employee)
{
    console.log(key);
    console.log(employee [key as keyof typeof employee])
}