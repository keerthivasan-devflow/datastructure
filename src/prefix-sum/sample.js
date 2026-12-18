const nums = [1, 2, 3, 4, 5];

const prefixSum = [];
prefixSum[0] = nums[0];

for (let i = 1; i < nums.length; i++) {
  prefixSum[i] = prefixSum[i - 1] + nums[i];
}

console.log("Original array:", nums);
console.log("Prefix sum array:", prefixSum);
