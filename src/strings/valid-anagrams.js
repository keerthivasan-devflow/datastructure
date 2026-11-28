// Approach 1 - Brute-Force Approach (using built-in functions)
function anagram(s, t) {
  return s.split("").sort().join("") === t.split("").sort().join("");
}

// Approach 2 - Optimized Code Implementation (using hashmap)
function validAnagram(s, t) {
  if (s.length !== t.length) return false;

  let smap = {};
  let tmap = {};

  for (let i = 0; i < s.length; i++) {
    smap[s[i]] = (smap[s[i]] || 0) + 1;
    tmap[t[i]] = (tmap[t[i]] || 0) + 1;
  }

  for (let key in smap) {
    if (smap[key] !== tmap[key]) return false;
  }

  return true;
}

console.log(validAnagram("apple", "lppea"));
console.log(validAnagram("cat", "rat"));

// Approach 3 - Optimized Code Implementation (using single hashmap) - "Reduced Space Complexity"
function validAnagram(s, t) {
  if (s.length !== t.length) return false;

  for (let i = 0; i < s.length; i++) {
    map[s[i]] = (map[s[i]] || 0) + 1;
    map[t[i]] = (map[t[i]] || 0) - 1;
  }

  for (let key in map) {
    if (map[key] !== 0) return false;
  }

  return true;
}

console.log(validAnagram("apple", "lppea"));
console.log(validAnagram("cat", "rat"));

// Approach 4 - Optimized Code Implementation (using hashmap)
function validAnagram2(s, t) {
  if (s.length !== t.length) return false;

  let map = {};
  for (let i = 0; i < s.length; i++) {
    map[s[i]] = (map[s[i]] || 0) + 1;
  }

  for (let i = 0; i < t.length; i++) {
    if (!map[t[i]] || map[t[i]] < 0) return false;
    else --map[t[i]];
  }

  return true;
}

console.log(validAnagram2("apple", "lppea"));
console.log(validAnagram2("cat", "rat"));
