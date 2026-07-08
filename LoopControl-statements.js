// Loop control statemnets - used to provide control over the loop flow
// print from 1 to 50, exclude numbers that is divisible by 3
// 2 types  Break & continue
for(let i=1;i<=50;i=i+1)
{
    if (i%3==0)
    {
        continue;// exit from the loop when the condition is met and re-enter
    }
    console.log(i)
}

// break - skip the execution and exit directly from the loop
//print the characters of given name and stop the execution if 'd' is present in the name
let name='Mayadevi'
for(let ch in name)
{
    if (name[ch]==='d')
    {
        break;
    }
    console.log(name[ch])
}