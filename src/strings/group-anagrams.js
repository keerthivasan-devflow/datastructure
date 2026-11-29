// Approach 1 - Brute-Force Approach (using built-in functions) - Sorted Key Technique
// Time Complexity - O(n * m log m) where n elements and o(m log m) for sorting time complexity for each element.
// Space Complexity - O(n * m) where n elements and m'characters for each element.

function GroupAnagram(strs) {
  let map = {};
  for (let i = 0; i < strs.length; i++) {
    let key = strs[i].split("").sort().join("");
    if (!map[key]) map[key] = [strs[i]];
    else map[key].push(strs[i]);
  }

  return Object.values(map);
}

console.log(GroupAnagram(["eat", "tea", "tan", "ate", "nat", "bat"]));
console.log(GroupAnagram([""]));

// Approach 2 - Optimized Code Implementation (using hashmap) - "Reduces Time Complexity".
// Time Complexity - O(n * m)
// Space Complexity - O(n * m)
function groupanagrams(strs) {
  let map = {};

  for (let i = 0; i < strs.length; i++) {
    let arrkey = Array(26).fill(0);
    let word = strs[i];

    for (let j = 0; j < word.length; j++) {
      let index = word.charCodeAt(j) - 97;
      arrkey[index]++;
    }

    let key = "";
    for (k = 0; k < 26; k++) {
      key = key + String.fromCharCode(97 + k) + arrkey[k];
    }

    if (!map[key]) map[key] = [word];
    else map[key].push(word);
  }

  return Object.values(map);
}

console.log(groupanagrams(["eat", "tea", "tan", "ate", "nat", "bat"]));
