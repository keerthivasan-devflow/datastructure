let numbers = [10, 5, 16, 98, 63, 12];

// Example 1
function searchElement(arr, target) {
  return arr.includes(target) ? arr.indexOf(target) : -1;
}

// Example 2
function linearSearch(arr, x) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === x) return i;
  }
  return -1;
}

console.log(linearSearch(numbers, 16));
console.log(linearSearch(numbers, 63));
console.log(linearSearch(numbers, 55));
