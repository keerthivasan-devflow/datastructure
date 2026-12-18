## What is sliding window algorithm?

- The sliding window algorithm is a problem-solving technique that’s designed to transform two nested loops into a single loop. It applies to arrays, lists or strings. Such problems are often approached with brute-force solutions that run in O(n²) or O(n³), but these are inefficient for large inputs.

- One pointer expands the window (usually the right pointer).
- The other (usually left) shrinks it to maintain a constraint (like length or sum).
- The sliding window technique is a special case of the two-pointer technique.
- All sliding window problems use two pointers, but not all two-pointer problems are sliding window problems.

## Below are some fundamental clues to identify sliding window algorithm problems

Examples : array, list or string type of data structure

- Fixed Sliding Window (Fixed length) - Finding maximum or minimum subarray, substrings which satisfy some specific condition.
- Dynamic Sliding Window (Variable length) - Concept is mainly based on ideas like the longest or shortest sequence of something that satisfies a given condition perfectly.

## Below is the basic steps to solve problems related to the sliding window technique:

- Use a HashMap or dictionary to count a specific array input and increase the window toward the right using an outer loop or advance window.
- Use an inner loop (or pointer) to shrink the window from the left when certain conditions are met.
- Store the maximum (or minimum) value found in any valid window during iteration, depending on the problem's goal.

## Examples

- The problem involves a contiguous subarray or substring.
  - `Find the maximum or minimum sum or length of a subarray or substring.`
- Maximum sum of a subarray of size K
- Minimum length subarray with sum at least K
- Longest substring without repeating characters
- Maximum number of consecutive ones
- Longest subarray satisfying a condition
- Finding the shortest or longest subarray with a condition. (Often used with hash maps or sets to track elements)

## Two Pointer Technique vs Sliding Window Technique

| Aspect           | Two Pointer                                 | Sliding Window                                        |
| ---------------- | ------------------------------------------- | ----------------------------------------------------- |
| Pointers         | Uses two indexes                            | Uses two boundaries                                   |
| Array type       | Works on both sorted and unsorted arrays    | Usually works on contiguous ranges                    |
| Pointer movement | Pointers move independently                 | Pointers move together; the window expands or shrinks |
| Common use cases | Pair finding, searching, comparing elements | Subarray and substring problems                       |
| Data range       | Can work with non-contiguous elements       | Usually works with contiguous elements                |

## Kadane's Algorithm

- Not a every subarray problem needs "sliding window". For example, finding a maximum subarray sum with negative numbers may requrie "Kadane's Algorithm"

let left = 0;
let set = new Set();

for (let right = 0; right < s.length; right++) {
while (set.has(s[right])) {
set.delete(s[left]);
left++;
}
set.add(s[right]);
// track max length here
}

## References

- https://builtin.com/data-science/sliding-window-algorithm
