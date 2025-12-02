// ⭐ 1. What is an Array?

// let  numbers=[1,2,3,,4,5];
// let  names=["pratiksha","parth"]


//⭐ 2. Accessing Values


//console.log(numbers[3])

//push() → Add at end
// numbers.push(9)
// console.log(numbers)
// numbers.push(10)
//  console.log(numbers)

//pop() → Remove last
// numbers.pop()
//  console.log(numbers)

//  ⭐ 5. shift() → Remove first
// numbers.shift()
//   console.log(numbers)

//   unshift() → Add at start
//   numbers.shift()
//   console.log(numbers)

//⭐ 7. indexOf() → Find index
// console.log(numbers.indexOf(3));
// ⭐ 8. includes() → Check if exists
// console.log(numbers.includes(3));

//slice() → Copy part-does not change original array.
// let  numbers=[1,2,3,4,5];
// let  part=numbers.slice(1,4);
// console.log(part)


//splice() → Add/Remove inside array-Changes original array.
// let arr = [10,20,30,40];
// arr.splice(1,2); // remove 2 items starting from index 1
// console.log(arr); // [10,40]


// ⭐ DAY-2 PRACTICE TASKS


// Task 1: Add three names to an array using push().
// let arr=[];
// arr.push("pratiksha","parth","payal");
// console.log(arr)

// Task 2: Remove first and last element from an array.
// let arr=[ 'pratiksha', 'parth', 'payal' ]
// arr.pop()
// arr.shift()
// console.log(arr)
// Task 3: Check if "apple" exists in the array.
// let  fruits=["apple","banana"]
// console.log(fruits.includes("apple"))
// Task 4: Return the 2nd and 3rd item using slice().
// let arr = [10,20,30,40];
// console.log(arr.slice(2,4))
// Task 5: Remove the 3rd element using splice().
// let arr = [10,20,30,40];
// arr.splice(3,1);
// console.log(arr)

// Task 6: Make an array of 5 numbers and get:

// first number

// last number

// length of array

let arr = [10,20,30,40,50];

// console.log(arr[1])
// console.log(arr[4])

console.log(arr.length) 