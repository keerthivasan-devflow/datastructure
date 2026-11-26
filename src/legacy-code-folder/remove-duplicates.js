// Approach 1 - Brute-Force Solution - Be careful, as this approach uses three pointers.
// Time Complexity
// Worst case: O(n²)
// Space Complexity - O(1)
function removeDuplicates_bruteforce(arr) {
  let x = 0;

  for (let i = 1; i < arr.length; i++) {
    // Check if arr[i] already exists in arr[0...x]
    let isDuplicate = false;
    for (let j = 0; j <= x; j++) {
      if (arr[i] === arr[j]) {
        isDuplicate = true;
        break;
      }
    }

    // If not a duplicate, add it to the unique section
    if (!isDuplicate) {
      x = x + 1;
      arr[x] = arr[i];
    }
  }

  return [arr, x + 1];
}

console.log(removeDuplicates_bruteforce([0, 0, 1, 1, 1, 1, 2, 3, 4, 4]));
console.log(removeDuplicates_bruteforce([5, 6, 7, 7, 7, 8]));
