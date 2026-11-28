// Approach 1 - Brute-Force Approach (OR) Optimized Code Implementation
// Time Complexity - O(n)
// Space Complexity - O(1)

function largestOddNumber(num) {
  for (let i = num.length - 1; i >= 0; i--) {
    if (parseInt(num[i]) % 2 !== 0) return num.slice(0, i + 1);
  }
  return "";
}

console.log(largestOddNumber("52"));
console.log(largestOddNumber("763"));
console.log(largestOddNumber("4206"));
console.log(largestOddNumber("7807212"));
console.log(largestOddNumber("319752"));
console.log(largestOddNumber(""));
console.log(largestOddNumber("2468"));

// Example 2 - To find the largest odd digit from the numerical string.
// Approach - Brute-Force Approach
// Time Complexity - O(n)
// Space Complexity - O(1)

function LargestOddDigit(s) {
  let max = 0;
  for (let i = 0; i < s.length; i++) {
    if (s[i] % 2 === 1 && s[i] > max) {
      max = s[i];
    }
  }
  return max || -1;
}
