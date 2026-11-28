// Approach 1 - Brute-Force Approach
// Time Complexity - O(n)
// Space Complexity - O(1)

function BalancedString(s) {
  let L = 0;
  let R = 0;
  let count = 0;
  for (let i = 0; i < s.length; i++) {
    if (s[i] === "R") R++;
    else L++;

    if (L === R) {
      count = count + 1;
      L = 0;
      R = 0;
    }
  }
  return count;
}

// Approach 2 - Instead of maintaining separate variables for "R" and "L" a single variable
// is used to optimize the logic - "temp".
// Time Complexity - O(n)
// Space Complexity - O(1)

function BalancedString(s) {
  let count = 0;
  let temp = 0;

  for (let i = 0; i < s.length; i++) {
    if (s[i] == "R") temp += 1;
    else temp -= 1;
    if (temp === 0) count += 1;
  }

  return count;
}

console.log(BalancedString("RLRRLLRLRL"));
console.log(BalancedString("RLRRRLLRLL"));
console.log(BalancedString("LLLLRRRR"));
