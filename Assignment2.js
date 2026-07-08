// Store a variable with given number. if the num is divisble by 3 , print eligible otherwise print Not eligible

let num1=5
if(num1%3==0)
{
    //console.log("Eligible!")

}
else
    {
       // console.log("Not Eligible")
    }

// Print the numbers from 1 to 150 with increment value of 2.
// skip printing 50,24,60 using loop control statemnt    

/*for(let i=1;i<=150;i=i+2)
{
 //
  
}

*/
   for(let i=1;i<=150;i++)
   {
     if (i===24 || i===50 || i===60)
        {
            continue;
        }
    // console.log(i)
   }
   
   //print "Hello" until the counter reaches 10

   let count1=11
   while(count1<=10)
   {
    console.log("Hello")
    count1++
   }