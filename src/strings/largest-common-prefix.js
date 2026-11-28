// Approach 1 - Brute-Force Approach (using Two For-Loop)

function LargestCommonPrefix(arr) {
  for (let i = 0; i < arr[0].length; i++) {
    for (let j = 1; j < arr.length; j++) {
      if (arr[0][i] !== arr[j][i] || i === arr[j].length)
        return arr[0].substring(0, i);
    }
  }
  return "";
}

// Approach 2 - Brute-Force Approach (using both While-Loop and For-Loop)

function LargestCommonPrefix(s) {
  let x = 0;
  while (x < s[0].length) {
    for (let i = 1; i < s.length; i++) {
      if (s[0][x] !== s[i][x] || x === arr[i].length)
        return s[0].substring(0, x);
    }
    x = x + 1;
  }
  return "";
}

console.log(LargestCommonPrefix(["flower", "flight", "flow"]));
console.log(LargestCommonPrefix(["appreciate", "apple", "appeal"]));
console.log(LargestCommonPrefix(["different"]));
