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
      key = key + String.fromCharCode(k + 97) + arrkey[k];
    }
    if (!map[key]) map[key] = [word];
    else map[key].push(word);
  }

  return Object.values(map);
}

console.log(groupanagrams(["eat", "tea", "tan", "ate", "nat", "bat"]));
