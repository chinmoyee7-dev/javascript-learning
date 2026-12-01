console.log("Day 06");



//define or declare a function

function printThis(){
    console.log("printing..")
}


//call or invoke a function

printThis();

//function as am expression
let printMe = function(){
    console.log(
        "print me"
    )
}

printMe();
console.log(printMe)


//parameters and arguments
function sum(a , b){
    const result = a+b;
    // console.log(result)
    return result;
}
let result = sum(10,9);


 
function double(x){
    return 2*x;
}
console.log(double(result));


//default parameters

function calc(a,b){
    return(2*(a+b))
}

calc(2,3)

function calculateThis(x, y, ...rest){
    console.log(x, y, rest)
}
calculateThis(1,2,3,4,5,6,7,8,9)


//nested function
function outer(){
    console.log("outer");

    return function inner(){
        console.log("inner")
    }

    //inner();
}

let retfunc = outer();
console.log(retfunc())


//callback
  const toCalBuz = "true";
function foo(func){
    console.log("foo")

    if(toCalBuz){
    func();
    }
}

foo(function(){
    console.log("buz")
})

//pure function


const greetingMsg= "hello "


function greeting(name){
    return "hello"+ name;
}

console.log(greeting(" chinmoyee"))


//higher order function

function getCamera(camera){
    camera();
}
getCamera(function(){
    console.log("sony");
})

function returnFunc() {
    return function() {
        console.log("hello")
    }
}


// const retFun = returnFunc();
// retFun()

//arrow function

// let greetMe = ("greetingMsg") => console.log("hello")

// greetMe("hola");


//iife

(function(count){
    console.log("IIFE",count)
})(1)



//task 01
function celsiusToFahrenheit(celsius){
    return(celsius *9/5)+32;
}
console.log(celsiusToFahrenheit(0));
console.log(celsiusToFahrenheit(25));
console.log(celsiusToFahrenheit(100));

// const celsiusToFahrenheit = (celsius) => (celsius* 9/5)+35;

//task02

function findMax(num1,num2){
   if(num1>num2){
    return num1;
   } 
   else{
    return num2;
   }
}

console.log(findMax(12,13));
console.log(findMax(-23,13));
console.log(findMax(-4,10));

//task03
function isPallindrome(str){
let left=0;
let right= str.length - 1;

while(left<right) {

    if(str[left]!==str[right]){
        return false;
    }

    left++;
    right--;
}
return true;
}

console.log(isPallindrome("madam"));
console.log(isPallindrome("chair"));

//task04

function factorial(n){
    let result=1;
    for(let i=1;i<=n;i++){
        result=result*i;

    }   
    return result;
}

console.log(factorial(5));

//task05

function countVowels(str) {
  let count = 0;

  for (let i = 0; i < str.length; i++) {
    let ch = str[i];

    if (
      ch === "a" || ch === "e" || ch === "i" || ch === "o" || ch === "u" ||
      ch === "A" || ch === "E" || ch === "I" || ch === "O" || ch === "U"
    ) {
      count++;
    }
  }

  return count;
}


console.log(countVowels("javascript")); 
console.log(countVowels("Education"));  

//task06
function capitalizeWords(sentence) {
  let result = "";

  for (let i = 0; i < sentence.length; i++) {
    
    if (i === 0 || sentence[i - 1] === " ") {
      result += sentence[i].toUpperCase();
    } else {
      result += sentence[i];
    }
  }

  return result;
}


console.log(capitalizeWords("hello world from javascript"));

//task07
//iife

(function(){
    console.log("hello,javascript",)
})()



//callback;
const calBuz = "true";
function foo(func) {
  console.log("foo");

  if (toCalBuz) {
    func();
  }
}

foo(function () {
  console.log("buz");
});
