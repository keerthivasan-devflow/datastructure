// Approach 1 - Using built-in string methods
// Time Complexity - O(n²)
// Space Complexity - O(1)
function JewelsAndStones(jewels, stones) {
  let count = 0;
  for (let i = 0; i < stones.length; i++) {
    if (jewels.includes(stones[i])) count++;
  }
  return count;
}

// Approach 2 - Brute-Force Approach
// Time Complexity - O(n²)
// Space Complexity - O(1)
function findJewels(jewels, stones) {
  let count = 0;
  for (let i = 0; i < stones.length; i++) {
    for (let j = 0; j < jewels.length; j++) {
      if (jewels[j] === stones[i]) {
        count++;
        break;
      }
    }
  }
  return count;
}

// Approach 3 - Optimized Code using Set()
// Hint : jewels must be unique, but stones can be duplicated!
// Time Complexity - O(n)
// Space Complexity - O(1) because it stores only 52 English Alphabets (26 uppercase and 26 lowercase) regardless of the input size.
// Whether you use an array or Set().
function JewelsAndStones(jewels, stones) {
  let count = 0;
  let jset = new Set();
  for (let i = 0; i < jewels.length; i++) {
    jset.add(jewels[i]);
  }

  for (let i = 0; i < stones.length; i++) {
    if (jset.has(stones[i])) count++;
  }
  return count;
}

console.log(JewelsAndStones("aA", "aAAbbbb"));
console.log(JewelsAndStones("z", "ZZ"));
