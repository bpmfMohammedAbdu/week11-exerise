//*? Question 1
console.log("Question 1");
// Given an array of numbers, write a function that prints in the console another array
// which contains all the even numbers in the original array, which also have even indexes only.
// ○ Test 1: getOnlyEvens([1, 2, 3, 6, 4, 8]) prints [ 4]
// ○ Test 2: getOnlyEvens([0, 1, 2, 3, 4]) prints [0, 2, 4]
//creat function named getOnlyEvens assept one array as a parameter :arr1
//first cake the parameter is array or not
// cake the array element is number
//creat lop that checke both array element and the element endex found in even index
//if it is even number and even index return the element it self

function getOnlyEvens(arr1) {
  if (!Array.isArray(arr1)) {
    return "the input must be array";
  }

  if (
    !arr1.every(function (element) {
      return !isNaN(element);
    })
  ) {
    return "all the array element must be number!! ";
  }
  let evenIndexArr = [];
  for (let i = 0; i < arr1.length; i++) {
    if (arr1[i] % 2 === 0 && i % 2 === 0) {
      evenIndexArr.push(arr1[i]);
    }
  }
  return evenIndexArr;
}
console.log(getOnlyEvens([1, 2, 3, 6, 4, 8]));
console.log(getOnlyEvens([0, 1, 2, 3, 4]));
console.log(getOnlyEvens([1, 2, 3, 6, 4, 8]));
console.log(getOnlyEvens([0, 1, "hi", 3, 4]));

//*? Question 2
console.log("Question 2");
// ● Create a function that takes a two-digit number as an parameter and prints "Ok" in
// the console if the given string is greater than its reversed digit version. If not, the
// function will print "Not ok"
// ○ Test 1: reverseCompare(72) prints "ok" because 72 > 27
// ○ reverseCompare(23) prints "Not ok", because 23 is not greater than 32
//* **********************
//creat a function named reverseCompare with one number as a parameter :number1
//cheake the input is number and only to digite
//then chenge the number to string
//reverse  the string
//retun to the srting in to number
//after all that compare the reverse of the number and the orginal number
// return ok if the orginal number is greaer than the reverse of it
//* ************************
function reverseCompare(number1){
  if (typeof number1 !== "number" || isNaN(number1)) {
    return "the input must be number!";
  }

  if(numberToString.length !== 2) {
    return "the input must be to digits";
  }

  ifreversedNumber = Number(numberToString.split("").reverse().join(""));
  if (number1 > reversedNumber) {
    return "ok";
  } else {
    return "Not Ok";
  }

}
console.log(reverseCompare(54));
console.log(reverseCompare(11));
console.log(reverseCompare("11"));
console.log(reverseCompare("hi"));

//*? Question 4 (Meera array)
console.log("Question 4");
// ● A Meera array is defined to be an array containing only numbers as its elements and for
// all n values in the array, the value n*2 is not in the array. So [3, 5, -2] is a Meera array
// because 3*2, 5*2 or 2*2 are not in the array. But [8, 3, 4] is not a Meera array because
// 2*4=8 and both 4 and 8 are elements found in the array. Write a function that takes an
// array of numbered elements and prints “I am a Meera array” in the console if its array
// does NOT contain n and also n*2 as value. Otherwise, the function prints “I am NOT a Meera array”
// ○ Test 1: checkMeera([10, 4, 0, 5]) outputs “I am NOT a Meera array” because 5 *2 is 10
// ○ Test 2: checkMeera([7, 4, 9]) outputs “I am a Meera array”
// ○ Test 1: checkMeera([1, -6, 4, -3]) outputs “I am NOT a Meera array” because -3 *2 is -6
//* **************************************
//creat a function named checkMeera with one input as a parameter :arr2
//first chake the parameter is array or not
// chake the array element is number
//chake the array each element of multiple by two exist in the array element
//if it exist return “I am NOT a Meera array”
//other wise “I am a Meera array”
//* ***********************************
function checkMeera(arr2) {
  if (!Array.isArray(arr2)) {
    return "the input must be array";
  }
  for (let i = 0; i < arr2.length; i++) {
    if (typeof arr2[i] !== "number" || isNaN(arr2[i])) {
      return "all the array element must be number!";
    }
  }
  for (let i = 0; i < arr2.length; i++) {
    let checkMeera = arr2[i] * 2;
    if (arr2.includes(checkMeera)) {
      return "I am NOT a Meera array";
    }
  }

  return "I am a Meera array";
}
console.log(checkMeera([10, 4, 0, 5]));
console.log(checkMeera([7, 4, 9]));
console.log(checkMeera([1, -6, 4, -3]));
