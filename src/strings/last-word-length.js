// Approach 1 - Using built-in string methods.
// Time Complexity - O(n)
// Space Complexity - O(n)
function LastWordLengthTraditional(str) {
  str = str.trim();
  str = str.split(" ");
  return str.at(-1).length;
}

// Approach 2 - Using double while loop.
// Time Complexity - O(n)
// Space Complexity - O(1)
function LastWordLength(str) {
  let n = str.length - 1;
  let count = 0;

  while (n >= 0) {
    if (str[n] === " ") {
      n--;
    } else {
      break;
    }
  }

  while (n >= 0) {
    if (str[n] !== " ") {
      count++;
      n--;
    } else {
      break;
    }
  }

  return count;
}

// Approach 3
function LastWordLength(str) {
  let n = str.length - 1;
  let count = 0;
  while (n >= 0) {
    if (str[n] !== " ") break;
    n--;
  }

  while (n >= 0) {
    if (str[n] === " ") break;
    count++;
    n--;
  }
  return count;
}

// Approach 4 - Using single-while loop
function LastWordLengthOptimized(str) {
  let n = str.length - 1;
  let count = 0;
  while (n >= 0) {
    if (str[n] !== " ") count++;
    else if (count > 0) break;
    n--;
  }
  return count;
}

console.log(LastWordLength("luffy is still joyboy"));
console.log(LastWordLength("   fly me   to   the moon  "));
console.log(LastWordLength("Hello World"));
