console.log("This is level 1 JavaScript code.");

// Add 2 numbers
function sum(a, b){
    return a+b;
}
console.log(`sum of 2 numbers = ${sum(2,3)}`);

const Add = (a,b)=>a+b;
console.log(Add(2,1));

//Swap Two Numbers
function swap(a,b){
    b=a+b;
    a=b-a;
    b=b-a;
    return [a,b];
}
console.log(`swapping of ${2} and ${3} numbers = ${swap(2,3)}`);

//4. Check Even or Odd
function checkEvenOdd(num){
    if(num%2===0)
    {
        console.log(`${num} is Even`);
    }
    else{
        console.log(`${num} is Odd`);
    }
}
checkEvenOdd(2);

//5. Find Largest of Two Numbers
function findlargest(a,b){
    return a>b?a:b;
}
console.log(`largest of ${2} and ${3} numbers = ${findlargest(2,3)}`);

//6. Find Largest of Three Numbers
function findlargestOfThree(a,b,c){
    if(a>b && a>c)
    {
        return a;
    }else if (b>a && b>c)
    {
        return b;
    }else{
        return c;
    }
}
console.log(`largest of ${2}, ${3}, and ${4} numbers is= ${findlargestOfThree(2,3,4)}`);

// console.log(a);
// let a = 10;

console.log(a);
var a = 10;