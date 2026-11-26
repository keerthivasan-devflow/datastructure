// Time complexity - O(n)
// Space complexity - O(1)

// Approach 1 - using built-in functions and for..of loop
function linearSearch(arr, target) {
  for (let val of arr) {
    if (val === target) return arr.indexOf(val);
  }
  return -1;
}

// Approach 2 - using traditional for..lopp
function linearSearch(nums, target) {
  for (let i = 0; i < nums.length; i++) {
    if (nums[i] == target) return i;
  }
  return -1;
}

console.log(linearSearch([3, 4, -19, 73, 0], 73));
console.log(linearSearch([3, 4, -19, 73, 0], 50));

// Check Below Code
function searchElement(arr, target) {
  if (arr.includes(target)) return arr.indexOf(target);
  else return -1;
}

function linearSearchElement(arr, target) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === target) return i;
  }
  return -1;
}

// Example 1: Basic integers
const numbers1 = [1, 2, 3];
console.log(searchElement(numbers1, 2));
console.log(linearSearchElement(numbers1, 2));

// Example 2: Mixed positive and negative
const numbers2 = [-5, 0, 10];
console.log(searchElement(numbers2, 10));
console.log(linearSearchElement(numbers2, 10));

// Example 3: Floating point values
const numbers3 = [2.5, 3.14, 7.8];
console.log(searchElement(numbers3, 24.11));
console.log(linearSearchElement(numbers3, 24.11));
