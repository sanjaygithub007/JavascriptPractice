// let name="sanjay"
// let age=25
// let ismale=true
// let company=null
// let address
// console.log(name);
// console.log(age);
// console.log(ismale);    
// console.log(company);
// console.log(address);
// console.log(typeof(company));
// console.log(typeof(address));

//  name="singh"
//  console.log(name);
//  var name1="sanjay"
//  var name1="singh"
//  console.log(name1);

//  //consditional statements
//  if(name=="sanjay")
//  {
//         console.log("name is sanjay singh");
//  }else{
//         console.log("name is not sanjay singh");
//  }

//  //for loop
//  for(let i=0;i<5;i++)
//  {
//     console.log(i);
//  }

//  //4. Sum of Elements in Array
//  let numbers=[11,22,33,44,55]
//  let sum=0;
//  for(let number of numbers)
//  {
//     sum=sum+number
//  }
//      console.log(sum);

// let names=["sanjay","ram","shyam","sita","gita"]
//  for(let name of names)
// {
//    console.log(name)
// }
// console.log(names.join(" "))
// for(let i=0;i<names.length;i++)
// {
//    console.log(names[i])
// }

// let fruits=["apple","banana","orange","grape"]
// fruits.push("kiwi")
// console.log(fruits); // prints: [ 'apple', 'banana', 'orange', 'grape', 'kiwi' ]
// fruits.pop()
// console.log(fruits); 
// fruits.unshift("mango")
// console.log(fruits); // prints: [ 'mango', 'apple', 'banana', 'orange', 'grape' ]
// fruits.shift()
// console.log(fruits); // prints: [ 'apple', 'banana', 'orange', 'grape' ]
// fruits.splice(1,0,"peach")
// console.log(fruits); // prints: [ 'apple', 'peach', 'banana', 'orange', 'grape' ]
// fruits.splice(1,1,"jaam")
// console.log(fruits);
// fruits.splice(1,3,"peach")
// console.log(fruits);
// fruits.unshift("mango","kiwi","banana")
// console.log(fruits); // prints: [ 'mango', 'kiwi', 'banana', 'apple', 'peach', 'orange', 'grape' ]
// let latestfruits=fruits.slice(1,3)
// console.log(latestfruits); // prints: [ 'kiwi', 'banana' ]
// let updatedfruits=fruits.concat(latestfruits)
// console.log(updatedfruits); // prints: [ 'mango', 'kiwi', 'banana', 'apple', 'peach', 'orange', 'grape', 'kiwi', 'banana' ]
// let reversedFruits=updatedfruits.reverse();
// console.log(reversedFruits); // prints: [ 'banana', 'kiwi', 'grape', 'orange', 'peach', 'apple', 'banana', 'kiwi', 'mango' ]
// let sortedfruits=reversedFruits.sort();
// console.log(sortedfruits); // prints: [ 'apple', 'banana', 'banana', 'grape', 'kiwi', 'kiwi', 'mango', 'orange', 'peach' ]
// let numberset=new Set(sortedfruits);
// console.log(numberset); // prints: Set { 'apple', 'banana', 'grape', 'kiwi', 'mango', 'orange', 'peach' }
// let fruitsinuppercase=sortedfruits.map(f=>f.toUpperCase())
// console.log(fruitsinuppercase); // prints: [ 'APPLE', 'BANANA', 'BANANA', 'GRAPE', 'KIWI', 'KIWI', 'MANGO', 'ORANGE', 'PEACH' ]
// let filterfruits=sortedfruits.filter(f=>f.length>5)
// console.log(filterfruits); // prints: [ 'banana', 'orange', 'peach' ]

let numbers=[1,2,3]
let sum=numbers.reduce((sum,number)=>sum+number)
console.log(sum); // prints: 55

let multiply=numbers.reduce((mul,number)=>mul*number,1)
console.log(multiply); // prints: 3628800

let maxnum=numbers.reduce((max,num)=>num>max?num:max,0)
console.log(maxnum); // prints: 3

let minnumber=numbers.reduce((min,num)=>num<min?num:min)
console.log(minnumber); // prints: 1

//Count Occurrences of Items
let items=["apple","banana","orange","apple","banana","kiwi"]
let itemCount=items.reduce((count,item)=>{
    count[item]=(count[item]||0)+1;
    return count;
},{});
console.log(itemCount); // prints: { apple: 2, banana: 2, orange: 1, kiwi: 1 }