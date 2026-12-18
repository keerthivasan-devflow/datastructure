// Approach 1 - Brute-Force Approach
// Time Complexity -  O(n²)
// Space Complexity - O(1)
function twosum(arr, target) {
  for (let i = 0; i < arr.length - 1; i++) {
    for (let j = i + 1; j < arr.length; j++) {
      let sum = arr[i] + arr[j];
      if (sum === target) return [i, j];
    }
  }
  return [];
}

// Approach 2 - Two Pointer Technique + Hash
// Time Complexity - O(n)
// Space Complexity - O(n)
function twosum(arr, target) {
  let hashmap = {};
  
  for (let i = 0; i < arr.length; i++) {
    hashmap[arr[i]] = i;
  }

  for (let i = 0; i < arr.length; i++) {
    let pairToFind = target - arr[i];
    if (hashmap[pairToFind] && hashmap[pairToFind] !== i)
      return [i, hashmap[pairToFind]];
  }

  return [];
}

console.log(twosum([2, 7, 11, 15], 60));
console.log(twosum([3, 2, 4], 100));
console.log(twosum([3, 3], 16));
