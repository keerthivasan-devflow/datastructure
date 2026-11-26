// Approach 1 - Optimal Solution
// Note: Both nums[i] != nums[x] and nums[i] > nums[x] can remove duplicates. However,
// nums[i] != nums[x] is the better choice because it also works with descending sorted arrays,
// eliminating the need for separate logic based on sorting order.

// Time Complexity - O(n)
// Space Complexity - O(1)
function removeDuplicates(arr) {
  let x = 0;
  // where i can be started from 1 index becauase arr[x] > arr[i] at 0th index will always be false
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > arr[x]) {
      x = x + 1;
      arr[x] = arr[i];
    }
  }
  return [arr, x + 1]; // where x + 1 represents the total number of unique elements
}

console.log(removeDuplicates([0, 0, 1, 1, 1, 1, 2, 3, 4, 4]));
console.log(removeDuplicates([5, 6, 7, 7, 7, 8]));

// Approach 2 - Using Set
// Time Complexity - O(n)
// Space Complexity - O(n)
function removeDuplicates_usingSet(arr) {
  return Array.from(new Set(arr));
  // return [...new Set(arr)];
}

console.log(removeDuplicates_usingSet([0, 0, 1, 1, 1, 1, 2, 3, 4, 4]));
console.log(removeDuplicates_usingSet([5, 6, 7, 7, 7, 8]));

function removeDuplicates_usingSet2(arr) {
  let set = new Set();
  for (let i = 0; i < arr.length; i++) {
    if (!set.has(arr[i])) {
      set.add(arr[i]);
    }
  }
  return { uniqueSet: [...set], size: set.size };
}

console.log(removeDuplicates_usingSet2([0, 0, 1, 1, 1, 1, 2, 3, 4, 4]));
console.log(removeDuplicates_usingSet2([5, 6, 7, 7, 7, 8]));
