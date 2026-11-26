// Note: Strings are immutable. If a DSA problem requires modifying individual characters, convert the string
// into an array using split(""). After modifying the array, use join("") to convert it back into a string.

function ReverseString(s, k) {
  s = s.split("");
  for (let i = 0; i < s.length; i = i + 2 * k) {
    for (let j = 0; j < Math.floor(k / 2); j++) {
      let temp = s[i];
      s[j] = s[i + 1];
      s[j + 1] = temp;
    }
  }
  return s.join("");
}

console.log(ReverseString("abcdefg"));
console.log(ReverseString("abcd"));
