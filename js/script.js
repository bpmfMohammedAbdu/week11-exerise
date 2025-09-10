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
