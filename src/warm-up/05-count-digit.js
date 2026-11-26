// 1. If the input is 0, return 1 because zero contains one digit.
// 2. If the input is negative, use abs() to ignore the negative sign when counting digits.

function built_in_countdigit(number) {
  number = Math.abs(number);
  if (number === 0) return 1;
  return number.toString().length;
}

function countdigit(number) {
  number = Math.abs(number);

  if (number === 0) return 1;

  let count = 0;
  while (number > 0) {
    number = Math.floor(number / 10);
    count = count + 1;
  }
  return count;
}

console.log(countdigit(256));
console.log(countdigit(0));
console.log(countdigit(-7834));
console.log(countdigit(23));
