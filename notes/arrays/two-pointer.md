## Two pointers

- Sorted Array – Sorting is required when pointer movement depends on comparing values (e.g., Two Sum).
- Unsorted Array – Sorting is not required when pointer movement depends on positions or conditions (e.g., Reverse Array).
- Sorting provides predictable pointer movement and improves search efficiency.
- Two pointers can also work on unsorted arrays, but sorted-array logic cannot always be applied which can give the wrong answer. (e.g., Two Sum).

## Two-Pointer Technique – Usually works with arrays, strings and linked lists

- To reduce time complexity from O(n²) to O(n) | O(n log n) and memory usage
- To efficiently solve problems involving sorted arrays, contiguous subarrays or intervals
- To modify the array in-place, finding pairs or ranges

## Classic Problems Solvable By Two Pointers

1. **Finding pairs, triplets, or quadruplets matching a sum or difference**

- Two Sum in a sorted array
- Pair Sum in sorted and/or rotated arrays
- Closest Pair to a target sum
- Three Sum, Four Sum, and K-Sum (identifying combinations for a specific sum)
- Count pairs/triplets with a particular absolute difference

2.  **Moving or Removing Elements Efficiently**

- Move Zeroes to End (in-place, maintaining order)
- Remove Occurrences of an element
- Remove duplicates (from sorted array)
- Unique Elements in Sorted Array (deduplicate in place)

3. **Merging or Comparing Subarrays**

- Merging two sorted arrays
- Finding intersections/unions of two sorted arrays
- K-th Element in Merged Sorted Arrays: Efficiently finding the K-th element when two arrays are combined, using two pointers.

4. **Reversing or Rearranging**

- Reverse an array or string in place
- Rearrange array in maximum-minimum form alternately
- Sorting an array of 0s, 1s, and 2s (Dutch National Flag problem)

5. **Optimizing or interpreting contiguous subarrays or windowed ranges**

- Smallest (or longest) subarray with sum greater than or equal to a value
- Longest subarray/segment under a sum constraint (sliding window variant)

6. **Comparing for Patterns or Special Pattern Recognition**

- Palindrome Check - if an array or string is a palindrome
- Sentence Palindrome (with spaces/characters) - (sentence palindrome, dominant pairs)

7. **Specialized Algorithms and Problem Patterns (Optimizing over intervals)**

- Container with Most Water: Maximizing area using heights at two pointers
- Trapping Rain Water problem (calculating water between bars)
- Celebrity problem (finding a node known by all but knowing no one)
- Intersection with distinct elements (no duplicates)
- Subarrays with maximal or minimal values within a constraint

8. **Other Applications**

- **Squares of a Sorted Array**: Merge from both ends based on the sorted input array.
- **Dominant Pairs**: Count pairs under specific relational constraints.
- **Celebrity Problem**: Find a node meeting celebrity criteria via elimination.

## References

[1] https://www.linkedin.com/pulse/solving-dsa-problems-two-pointers-technique-zubair-jamil-5fwzf
[2] https://www.geeksforgeeks.org/top-problems-on-two-pointers-technique-for-interviews/
[3] https://www.geeksforgeeks.org/dsa/two-pointers-technique/
[4] https://www.desiqna.in/7302/two-pointers-list-all-good-problems-list-tricks-concepts-2022
[5] https://usaco.guide/silver/two-pointers
[6] https://bytebytego.com/courses/coding-patterns/two-pointers/introduction-to-two-pointers?fpr=javarevisited
[7] https://www.youtube.com/watch?v=QzZ7nmouLTI
[8] https://www.geeksforgeeks.org/dsa/top-problems-on-two-pointers-technique-for-interviews/
[9] https://www.codechef.com/practice/two-pointers
[10] https://leetcode.com/problem-list/two-pointers/
[11] https://www.sharpener.tech/blog/two-pointers-technique-in-algorithms/
[12] https://blog.heycoach.in/two-pointer-technique-for-array-problems/
