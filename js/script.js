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