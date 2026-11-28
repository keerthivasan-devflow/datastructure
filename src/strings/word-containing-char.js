// Approach 1 - Brute-Force Approach (using built-in functions)
function WordContainingCharacter(words, x) {
  let res = [];
  for (let i = 0; i < words.length; i++) {
    if (words[i].includes(x)) {
      res.push(i);
    }
  }
  return res;
}

// Approach 2 - Brute-Force Approach (using Two For-Loop)
// Time Complexity - O(n * m) → where n represents the number of words in the array and m represents the length of each word.
// Space Complexity - O(1) → because 'result' array is never used in the logic. Otherwise, it would be O(m).
function FindWordsContainingCharacter(words, x) {
  let res = [];
  for (let i = 0; i < words.length; i++) {
    for (let j = 0; j < words[i].length; j++) {
      if (words[i][j] === x) {
        res.push(i);
        break; // Note: Without 'break', the index of duplicate characters will also be added.
      }
    }
  }
  return res;
}

console.log(WordContainingCharacter(["leet", "code"], "e"));
console.log(WordContainingCharacter(["abc", "bcd", "aaaa", "cbc"], "z"));
console.log(WordContainingCharacter(["abc", "bcd", "aaaa", "cbc"], "a"));
