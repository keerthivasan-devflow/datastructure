// Case 1 - Brute-Force Approach (using multiple passes)
// Time Complexity - O(n)
function sortColors(nums) {
  let countZero = 0;
  let countOne = 0;
  let countTWo = 0;

  for (let i = 0; i < nums.length; i++) {
    if (nums[i] === 0) countZero++;
    else if (nums[i] === 1) countOne++;
    else countTWo++;
  }

  let x = 0;
  while (countZero > 0) {
    nums[x] = 0;
    x++;
    countZero--;
  }

  while (countOne > 0) {
    nums[x] = 1;
    x++;
    countOne--;
  }
  while (countTWo > 0) {
    nums[x] = 2;
    x++;
    countTWo--;
  }

  return nums;
}

console.log(sortColors([2, 0, 2, 1, 1, 0]));
console.log(sortColors([2, 0, 1]));

// Case 2 - Optimal Approach - Dutch National Flag Algorithm (using one-pass)
// Time Complexity - O(n)
function sortColors(nums) {
  let low = 0;
  let mid = 0;
  let high = nums.length - 1;

  while (mid <= high) {
    if (nums[mid] === 0) {
      [nums[low], nums[mid]] = [nums[mid], nums[low]];
      low++;
      mid++;
    } else if (nums[mid] == 1) mid++;
    else {
      [nums[mid], nums[high]] = [nums[high], nums[mid]];
      high--;
    }
  }

  return nums;
}
console.log(sortColors([2, 0, 2, 1, 1, 0]));