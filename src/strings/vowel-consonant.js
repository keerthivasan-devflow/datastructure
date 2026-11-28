// Approach 1 - Brute-Force Approach (using hashmap)
// Time Complexity - O(n)
// Space Complexity - O(1)

function MaxVowelsConsonants(s) {
  let hash = {};

  let vowelCount = 0;
  let consonantCount = 0;
  let vowels = ["a", "e", "i", "o", "u"];

  for (let i = 0; i < s.length; i++) {
    if (!hash[s[i]]) {
      hash[s[i]] = 1;
    } else {
      hash[s[i]] = hash[s[i]] + 1;
    }
  }

  for (let i = 0; i < s.length; i++) {
    if (vowels.includes(s[i])) {
      if (hash[s[i]] > vowelCount) vowelCount = hash[s[i]];
    } else {
      consonantCount = Math.max(hashmap[keys[i]], consonantCount);
    }
  }

  if (vowelCount === 0 && consonantCount === 0) return 0;
  return vowelCount + consonantCount;
}

// Approach 2 - Optimized Code Implementation - Eliminated redundant character-frequency checks by iterating over unique characters.
// Time Complexity - O(n) * O(1) = O(n)
// Even though vowels.includes() is used, it checks at most 5 elements in the array. 
// Therefore, the includes() operation takes O(1) time.
// Space Complexity - O(1).

function MaxVowelsConsonants(s) {
  let hash = {};

  let vowelCount = 0;
  let consonantCount = 0;
  let vowels = ["a", "e", "i", "o", "u"];

  for (let i = 0; i < s.length; i++) {
    if (!hash[s[i]]) {
      hash[s[i]] = 1;
    } else {
      hash[s[i]] = hash[s[i]] + 1;
    }
  }

  let keys = Object.keys(hash);
  for (let i = 0; i < keys.length; i++) {
    if (vowels.includes(keys[i])) {
      if (hash[keys[i]] > vowelCount) vowelCount = hash[keys[i]];
    } else {
      if (hash[keys[i]] > consonantCount) consonantCount = hash[keys[i]];
    }
  }

  if (vowelCount === 0 && consonantCount === 0) return 0;
  return vowelCount + consonantCount;
}

console.log(MaxVowelsConsonants("successes"));
console.log(MaxVowelsConsonants("aeiaeia"));
console.log(MaxVowelsConsonants("keerthi"));
