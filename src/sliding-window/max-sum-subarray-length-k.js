// Approach 1 - Brute-Force Approach
// Time Complexity - O(nk)
function MaxSumSubarray(nums, k) {
  let max = 0;
  for (let i = 0; i < nums.length - k; i++) {
    let sum = 0;
    for (let j = i; j < i + k; j++) {
      sum = sum + nums[j];
    }
    max = Math.max(max, sum);
  }

  return max;
}

console.log(MaxSumSubarray([1, 4, 2, 10, 23, 3, 1, 0, 20], 4));

// Approach 2 - Optimal Solution
// Time Complexity - O(n)
function MaxSumSubarray(nums, k) {
  let wsum = 0;
  for (let i = 0; i < k; i++) {
    wsum += nums[i];
  }

  let maxsum = wsum;
  for (let j = k; j < nums.length; j++) {
    wsum += nums[j];
    wsum -= nums[j - k];
    maxsum = Math.max(maxsum, wsum);
  }

  return maxsum;
}

// Approach 3 - Remove duplicates from the subarrays
function AverageSubarray(nums, k) {
  let wsum = 0;
  let set = new Set();
  for (let i = 0; i < k; i++) {
    wsum += nums[i];
    set.add(nums[i]);
  }

  let maxsum = 0;
  if (set.size === k) maxsum = wsum;

  for (let j = k; j < nums.length; j++) {
    wsum += nums[j];
    wsum -= nums[j - k];

    set.delete(nums[j - k]);
    set.add(nums[j]);

    if (set.size === k) maxsum = Math.max(maxsum, wsum);
  }

  return maxsum;
}
console.log(AverageSubarray([1, 4, 2, 10, 23, 3, 1, 0, 20], 4));
console.log(AverageSubarray([1, 5, 4, 2, 9, 9, 9], 3));