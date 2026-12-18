// Approach 1 - Brute-Force Approach
// Time complexity - O(n³)
// Space complexity - O(1)
var threeSum = function (numbers) {
  let res = [];
  for (let i = 0; i < numbers.length - 2; i++) {
    for (let j = i + 1; j < numbers.length - 1; j++) {
      for (let k = j + 1; k < numbers.length; k++) {
        let sum = numbers[i] + numbers[j] + numbers[k];
        if (sum === 0) {
          res.push([numbers[i], numbers[j], numbers[k]]);
        }
      }
    }
  }
  return res;
};

console.log(threeSum([-1, 0, 1, 2, -1, -4]));

// Time complexity -  O(n²)
// Space complexity - O(1)
var threeSum = function (nums) {
  nums.sort((a, b) => a - b);
  let ans = [];
  for (let i = 0; i < nums.length; i++) {
    if (nums[i] !== nums[i - 1]) twoSum(nums, i, ans);
  }
  return ans;
};

var twoSum = function (nums, x, ans) {
  let i = x + 1;
  let j = nums.length - 1;
  while (i < j) {
    let sum = nums[i] + nums[j] + nums[x];

    if (sum < 0) i++;
    else if (sum > 0) j--;
    else {
      ans.push([nums[i], nums[j], nums[x]]);
      i++;
      j--;
      while (nums[i] === nums[i - 1] && i < j) i++;
    }
  }
  return null;
};
