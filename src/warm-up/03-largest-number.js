function largestNumber(arr) {
  let max = 0;
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] > max) {
      max = arr[i];
    }
  }
  return max;
}

console.log(largestNumber([4, 9, 0, 2, 8, 7, 1]));
console.log(largestNumber([10, 5, 16, 98, 63, 12]));
console.log(largestNumber([10, 20, 20]));
