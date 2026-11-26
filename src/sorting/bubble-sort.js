// Time Complexity
// Best case: O(n) — For already sorted array.
// Average case: O(n²)
// Worst case: O(n²)
// Space complexity: O(1) — In-place sorting.

function bubblesort(nums) {
  let n = nums.length;
  for (let i = 0; i < n - 1; i++) {
    let swapped = false;
    for (let j = 0; j < n - 1 - i; j++) {
      if (nums[j] > nums[j + 1]) {
        let temp = nums[j];
        nums[j] = nums[j + 1];
        nums[j + 1] = temp;
        swapped = true;
      }
    }
    if (!swapped) break; // Note: This is called Early Termination Optimization in Bubble Sort.
  }
  return nums;
}

console.log(bubblesort([5, 2, 4, 1])); // Random array integers to sort in ascending order.
console.log(bubblesort([10, 20, 30, 40, 50])); // To check for an already sorted array.

// 1. Why do we need to declare the "swapped" flag inside the outer "for" loop?
// 2. What is the problem with declaring the "swapped" flag before the loop?

// Once swapped becomes true during the first pass, it remains true for all subsequent passes.
// So if (!swapped) break won't work as intended.
// If no swaps happen in a particular pass, the array is already sorted, so we stop.
