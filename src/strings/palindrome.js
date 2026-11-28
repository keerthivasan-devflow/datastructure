// Approach 1 - Brute-Force Approach (using built-in functions)
function palindrome(s) {
  let fstr = s.toLowerCase().replace(/[^a-zA-Z]/g, "");
  let rstr = fstr.split("").reverse().join("");
  return fstr == rstr;
}

// Approach 2 - Brute-Force Approach (using swapping technique)
function palindrome(s) {
  s = s.toLowerCase();
  let fstr = "";

  for (let i = 0; i < s.length; i++) {
    if (s[i].match(/[a-zA-Z]/gi)) {
      fstr += s[i];
    }
  }

  let rstr = fstr.split("");
  let n = rstr.length;

  for (let i = 0; i < n / 2; i++) {
    let temp = rstr[i];
    rstr[i] = rstr[n - 1 - i];
    rstr[n - 1 - i] = temp;
  }

  return fstr === rstr.join("");
}

// Approach 3 - Optimized Code Implementation (using Single For-Loop)
function palindrome(s) {
  s = s.toLowerCase();
  let ftxt = "";
  let rtxt = "";

  for (let i = 0; i < s.length; i++) {
    if (s[i].match(/[a-z0-9]/)) {
      ftxt = ftxt + s[i];
      rtxt = s[i] + rtxt;
    }
  }

  return ftxt === rtxt;
}

console.log(palindrome("A man, a plan, a canal: Panama"));
console.log(palindrome("race a car"));
console.log(palindrome(" "));
