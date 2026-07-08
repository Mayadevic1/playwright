function add()
{
    if(arguments.length==2)
    {
        console.log("Sum of 2 Numbers:",arguments[0]+arguments[1])
    }
    else if(arguments.length==3)
    {
        console.log("Sum of 3 Numbers:",arguments[0]+arguments[1]+arguments[2])
    }
    else 
    {
        console.log("Invalid Number Of Arguments")
    }
}
add(10,20)
add(1,2,3)
add(1)