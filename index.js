// question 1

const greeting = "Hello,World!";
console.log(greeting);

// question 2

const multiply = (a,b) => {
    return a*b;
}
console.log(multiply(3,5))

// question 3

for(let i=1; i<=10; i++){
    console.log(i)
}

// question 4

const isOdd = (n) =>{
    if(n % 2 !== 0){
        return true ;
    }else{
        return false;
    }
}

console.log(isOdd(9))

// question 5

let num = Number("456");
console.log(num)

// question 6

const capitalize = (str) =>{
    return String(str).charAt(0).toUpperCase() + String(str).slice(1);
}
console.log(capitalize("hello"))

// question 7

let number = 5;

while(number >1){
    number = number-1;
    console.log(number)
}

// question 8

let age = 12 ;
if(age >= 18){
    console.log("adult");
}else{
   console.log("minor");
}

// question 9

const reverseArrey = (arry) =>{
    return arry.slice().reverse();
}
console.log(reverseArrey([1,2,3,4,5]))

// question 10

const colors =["red","blue","green"];
console.log(colors.pop());

// question 11

const removeVowels = (str) => {
    return str.replace(/[aeiouAEIOU]/g, '');
}
console.log(removeVowels("hello word"))

// question 12

const personal = {
    name:"erneste",
    age:12,
    city:"Kigali"
}

// question 13

const sumArray = () =>{
    let sum = 0 ;
    const arry = [1,2,3,4,5];
    for(let i =0; i<arry.length; i++){
        sum = sum +arry[i]
    }
    return sum;
}
console.log(sumArray())

// question 14

const isPalindrome = (str) =>{
    const result = str.split("").reverse().join('')
    if(str !== result){
        return false;
    }else {
        return true;
    }
}
console.log(isPalindrome("ibigore"));

// question 15

const numStr = String(100)
console.log(numStr)

// question 16

    const arrays = [1,2,3,4];
    const doubleArray = arrays.map(array => array*2);
    console.log(doubleArray);

    // question 17

    const countCharacters = (str) =>{
        return str.length;
    }
    console.log(countCharacters("nshimiyumukiza"));

    // question 18

    const str = "hello";
    console.log(str.includes("e"));

    // question 19

    const getFirstElement = (array) => {
        const result = array[0];
        return result;
    }
    console.log(getFirstElement([9,2,3,4,5]));

     // question 20

     const removeDuplicates = (array) => {
        const result = [... new Set(array)];
        return result
     }
     console.log(removeDuplicates([1,2,2,3,3,4,5,5,6]))



   



