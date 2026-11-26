// Example 1: Print natural numbers from n to 1
function naturalNumbers(num) {
  if (num === 0) return;
  console.log(num);
  num = num - 1;
  naturalNumbers(num);
}

let number = 5;
naturalNumbers(number);

// Example 2: Print natural numbers from 1 to n
let range = 100;
function naturalNumbers(num) {
  if (num > range) return;
  console.log(num);
  num = num + 1;
  naturalNumbers(num);
}

naturalNumbers(1);
