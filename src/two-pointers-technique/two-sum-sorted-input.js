// Approach 1 - Optimized code
// Time Complexity - O(n)
// Space Complexity - O(1)

function twosum(nums, target) {
  let left = 0;
  let right = nums.length - 1;

  while (left < right) {
    let sum = nums[left] + nums[right];
    if (sum === target) return [left + 1, right + 1];
    else if (sum > target) right--;
    else left++;
  }
  return [];
}

console.log(twosum([2, 7, 11, 15], 60));
console.log(twosum([2, 7, 11, 15], 9));
console.log(twosum([2, 7, 11, 15], 26));
console.log(twosum([9, 1, 4, 0, 3], 7));
console.log(twosum([0, 1, 3, 4, 9], 7));

let numbers = [10, 20, 35, 50];
let mixedintegers = [-8, 1, 4, 6, 10, 45];
let leetcode = [3, 3];
let leetcode2 = [3, 2, 4];
console.log(twosum(numbers, 60));
console.log(twosum(numbers, 100));
console.log(twosum(mixedintegers, 16));
console.log(twosum(leetcode, 6));
console.log(twosum(leetcode2, 6));
