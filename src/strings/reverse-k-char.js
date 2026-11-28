// Note: Strings are immutable — If a DSA problem requires modifying individual characters, convert the string
// into an array of characters using split(""). After modifying the array, use join("") to convert it back into a string.

// Approach 1 – Reverses k characters, regardless of the value of k.
// Time Complexity - O(n²)
// Space Complexity - O(n)
function ReverseString(str, k) {
  let s = str.split("");
  let mid = Math.floor(k / 2);
  for (let x = 0; x < s.length; x = x + 2 * k) {
    for (let i = 0; i < mid; i++) {
      let temp = s[x + i];
      s[x + i] = s[x + k - 1 - i];
      s[x + k - 1 - i] = temp;
    }
  }
  return s.join("");
}

console.log(ReverseString("abcdefghijklmno", 2));
console.log(ReverseString("abcd", 2));

// Approach 2 – Single Loop with Two Pointers (works only when k = 2)
// Time Complexity - O(n)
// Space Complexity - O(n)
function reverseKchars(s, k) {
  s = s.split("");
  let left = 0;
  let right = 1;

  while (left < s.length) {
    [s[left], s[right]] = [s[right], s[left]];
    left = left + 2 * k;
    right = right + 2 * k;
  }
  return s.join("");
}

console.log(reverseKchars("abcdefghijklmno", 2));
console.log(reverseKchars("abcd", 2));
