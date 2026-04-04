// console.log(firstName);
// let username ='bibekananda'
// let age = 34;

// var firstName = 'bibek'
// let lastname ='khatua'
// alert('my name is bibek')

// let userIntro = 'hi,my name is ' + firstname +' ' + lastname + ' ' + age
// confirm("Hii bibek keseho")
// prompt("Hii bibek keseho")
// const message = 'hello'
// var bibek = 'Khatua'
// const faltumessge = '    hi,bibek keshe hoo    '
// const finalmessage = faltumessge.trim()
// console.log('hello biek');
// let a=5 , b= 10;
// console.log("a = ",a,"& b=",b);
// for(let i=1;i<=5;i++){
//   console.log("bibek")

// for(let i=0;i<=100;i++){
// if(i%2==0)
// console.log(i);
// }

// let marks= [85,97,44,37,76,60];

// let sum = 0

// for(let valu of marks){
//   sum += valu;
// }
// let avg = sum/marks.length
// console.log(`avg valu= ${avg}`);

// let cities = ["delhi","pune","mumbai","cuttack"];

// for (let city of cities){
//   console.log(city.toUpperCase());
// }

// let marks = [85,97,44,37,76,60];

// let sum=0;
// for(let mark of marks){

//   sum = mark + sum;
// }

// let avg = sum/6;

// console.log(avg);

// let items = [250,645,300,900,50];

// let i = 0;

// for(let item of items){

//   let offer = item / 10 ;
//   items[i] = items[i] - offer;
//   i++
// }
// console.log(items);

// let num = [40,50,59,58,5];

// num.push(10,20,32);

// console.log(num);

// console.log("abc".toUpperCase());

// function bibek(){
// console.log("my name is bibek");

// }
// bibek();

// function sum (x,y){
//   console.log(x+y);
// }

// function mul(a,b){
//   return a*b;
// }

// const arrowmul = (a,b) => {
// console.log(a*b);
// }


// function wordvowel(str){
//   let word = 0;
//   for ( const char of str){
//     if( char === "a"|| char === "e" || char === "i" || char === "o" || char === "u"){
//       word++;
//     }
//     }
//     console.log(word);
//   }

// let arr = [1,2,3,4,5];

// arr.forEach((val) =>{
//   console.log(val * val);
// })

// let arr = [94,50,92,95,56,60]

// let newarr = arr.filter((val)=>{
//   return val>90;
// });
// console.log(newarr);

// let n = prompt("enter a number");

// let arr = [];

// for(let i=1; i<=n ; i++){
//   arr[i-1]=i;
// }

// console.log(arr);

// let addnum = arr.reduce((pre,curr)=>{
//   return pre + curr ;
// })
// console.log(addnum);

// let mul = arr.reduce((pre,curr)=>{
//   return pre*curr;
// })

// console.log("mul=",mul);


// let h2 = document.querySelector("h2");
// console.dir(h2.innerText);
// h2.innerText = h2.innerText + "from apna college student";


// let div=document.querySelector("div");
// console.log(div);

// let id = div.getAttribute("id");
// console.log(id);

// let Name = div.getAttribute("Name");
// console.log(Name);

// let para = document.querySelector("p");
// console.log(para.setAttribute("class","new class"));


// let div = document.querySelector("div");

// let newBtn = document.createElement("button");
// newBtn.innerText="click me";

// newBtn.style.color="white";
// newBtn.style.backgroundColor="blue";

// document.querySelector("body").append(newBtn);
// const a = 4;
// const b = 7;

// const sum = (x, y) => x + y;

// // const f = sum(4, 6);
// console.log(sum(4, 5));

// function ram(name) {
//   return "hello " + name;
// }
// console.log(ram("bibek"));

// function squarenum(n){
//   return (n*n);
// }
// console.log(squarenum(3));

// const name = "bibek";
// const age = 23;
// const course = "CSE";
// const isEnrolled = true;

// function printStudentDetails() {
//   console.log("Name: " + name);
//   console.log("Age: " + age);
//   console.log("Course: " + course);
//   console.log("Status: " + (isEnrolled ? "Enrolled" : "Not Enrolled"));
// }

// printStudentDetails();


// // Take two numbers
// let num1 = 20;
// let num2 = 6;

// // Arithmetic operations
// console.log("Sum: " + (num1 + num2));
// console.log("Difference: " + (num1 - num2));
// console.log("Product: " + (num1 * num2));
// console.log("Remainder: " + (num1 % num2));

// // Comparison
// if (num1 > num2) {
//   console.log("First number is greater than second");
// } else {
//   console.log("First number is not greater than second");
// }

// // Ternary operator for pass/fail
// let score = 65;

// console.log(score >= 50 ? "Pass" : "Fail");

// if("null"){
//   console.log("bibek");
// }

// while(1){
//   console.log('*')
// }

// i=0
// while(i=4){
//   console.log('*');
// }

// let ch=['abc',2002,'c'];
// for(let b in ch){
//   console.log(ch[b]);
// }
// let arr=['abc',2002,'c'];
// // ch[2];
// console.log(arr.push("e"));

// let ch = ['abc', 2002, 'c'];
// // ch[2];
// // console.log(ch.shift("t"));
// ch.unshift(0);
// console.log(ch);
// let arr = ['abc', 2002, 'c'];
// arr.includes("b");
// console.log(arr.includes('abc'));
// let arr = [1, 2, 3, 4, 5, 6];

// let newarr = arr.slice(1,2);

// console.log(newarr);

// let arr = [1, 2, 3, 4, 5, 6];

// let newarr = arr.splice(1,4,88);

// console.log(newarr);
// console.log(arr);

// let arr1 = [1, 2, 3, 4, 5, 6];
// let arr2 = [11,33,44,55];
// // let arr3=arr1 + arr2;
// let arr3=arr1.concat(arr2)
// console.log(arr3);
// let arr=['h','i','i'];

// console.log(arr.join(''));
// let arr= [1, 2, 3, 4, 5, 6];
// Map();
// let arr = [1, 2, 3, 4];
// let result = arr.map(function(x) {
//     return x * 2;
// });
// console.log(result);

// const c1 = [
//   { name: '1', age: 22 },
//   { name: '2', age: 88 }
// ];

// let names = c1.map(nam => nam.age);

// console.log(names);

// let nums=[1,2,3,4,6];
// // let even=nums.filter(i=>i%2==0);
// // console.log(even);
// let greater=nums.filter(i=>i>10);
// console.log(greater);
// let logs = [{ name: 'bibek', isactive: true },
// { name: 'khatua', isactive: false }
// ];
// let activep = logs.filter(u => u.isactive);
// console.log(activep);
// let nums = ['apple','aeroplane','bus','cat','ball'];
// let result = nums.filter(U =>U.startsWith('b'));
// console.log(result);

// let nums = ['apple','aeroplane','bus','cat','ball'];
// let result = nums.filter(U =>U.endsWith('t'));
// console.log(result);

// let arr = [1, 2, 3, 4];

// let sum = arr.reduce((acc, curr) => acc + curr, 6);

// console.log(sum);

// let fruits = ['apple', 'banana', 'apple'];

// let count = fruits.reduce((acc, curr) => {
//   acc[curr] = (acc[curr] || 0) + 1;
//   return acc;
// }, {});
// console.log(count);
// let arr = [ [1,2] , [3,4] ,[4,5]];
// let flat = arr.reduce((acc,curr)=>acc.concat(curr),[]);
// console.log(flat);

// let num=[1,3,7];
// console.log(num.some(n=>n %2 == 0));


let num=[2,6,4];

console.log(num.every(n=>n %2 == 0));

// Array.every((Element) => condition);