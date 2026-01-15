// looping

// instead of writing same code many times i use a looping

// 1. for looping

// Syntax

// for (initialiazation;condition;increment/decrement)
// {
//    code here
// }

//task 1 : to print from 1 to 5

for(let i=1; i<=5; i++)
{
  console.log(i) // code will execute when condition is true
}

// i=1  1<=5  true  1  1++
// i=2  2<=5  true  2  2++
// i=3  3<=5  true  3  3++
// i=4  4<=5  true  4  4++
// i=5  5<=5  true  5  5++
// i=6  6<=5  false  the loop end

// task 2 : to print from 5 to 1

for(let i=5; i>=1; i--)
{
  console.log(i) // code will execute when condition is true
}

// i=5  5>=1  true  5  5--
// i=4  4>=1  true  4  4--
// i=3  3>=1  true  3  3--
// i=2  2>=1  true  2  2--
// i=1  1>=1  true  1  1--
// i=0  0>=1  false  the loop end

// logic 
// if number % 2 is zero then even
// if number % 2 is one then odd

// task 3: print even numbers from 1 to 20

console.log("Even numbers from 1 to 20")
for(let i=1; i<=20; i++)
{
  if(i%2==0)
  {
    console.log(i)  
  }
}


// task 3: print odd numbers from 1 to 20


console.log("odd numbers from 1 to 20")
for(let i=1; i<=20; i++)
{
  if(i%2==1)
  {
    console.log(i)  
  }
}


// 2. while loop

// Syntax

initialization
while(condition)
{
  // code executes
  increment/decrement
}

// Task 1: Print from 1 to 5 using while loop

let i=1;
while(i<=5)
{
  console.log(i) // code will execute when condition is true
  i++;
}

// Task 2: Print from 5 to 1 using while loop

let i=5;
while(i>=1)
{
  console.log(i) // code will execute when condition is true
  i--;
}

// Task 3: print even numbers from 1 to 20 using while

let i=1;
while(i<=20)
{
  if(i%2==0)
  {
    console.log(i) // code will execute when condition is true
  }
  i++;
}