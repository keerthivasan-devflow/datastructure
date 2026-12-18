// Case 1 - Functional Recursion
function factorial(num) {
  if (num == 1) return 1;
  return num * factorial(num - 1);
}

console.log(factorial(5));
console.log(factorial(4));
console.log(factorial(3));

// Case 2 - Parameterized Recursion Function
function factorial(n, result = 1) {
  if (n === 0) return result;

  return factorial(n - 1, result * n);
}

console.log(factorial(5));
