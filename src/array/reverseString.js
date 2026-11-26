// Approach 1 - optimal Solution (Swapping Technique)
// Time Complexity - O(n)
// Space Complexity - O(1)
function reverseString(string) {
  let n = string.length;
  let mid = Math.floor(n / 2);
  for (let i = 0; i < mid; i++) {
    let temp = string[i];
    string[i] = string[n - 1 - i];
    string[n - 1 - i] = temp;
  }
  return string;
}

console.log(reverse(["d", "o", "g"]));
console.log(reverse(["k", "e", "e", "r", "t", "h", "i"]));
console.log(reverse(["a", "p", "p", "l", "e"]));
console.log(reverse(["o", "r", "a", "c", "l", "e"]));

// Approach 2 - Optimal Solution using swaping technique with the help of ES6-Destructuring an array concept
// Correct: When left < right, two different positions need to be swapped.
// Incorrect: When left <= right, both pointers refer to the same middle element. Swapping it with itself is unnecessary.
// Time complexity - O(n)
// Space complexity - O(1)
function reverse(str) {
  let left = 0;
  let right = str.length - 1;
  while (left < right) {
    [str[left], str[right]] = [str[right], str[left]];
    left++;
    right--;
  }
  return str;
}
