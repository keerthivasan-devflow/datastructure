## Two pointers

- Sorted Array – Sorting is required when pointer movement depends on comparing values (e.g., Two Sum).
- Unsorted Array – Sorting is not required when pointer movement depends on positions or conditions (e.g., Reverse Array).
- Sorting provides predictable pointer movement and improves search efficiency.
- Two pointers can also work on unsorted arrays, but sorted-array logic cannot always be applied which can give the wrong answer. (e.g., Two Sum).

## Two-Pointer Technique – Usually works with arrays, strings and linked lists

- To reduce time complexity from O(n²) to O(n) | O(n log n) and memory usage
- To efficiently solve problems involving sorted arrays, contiguous subarrays or intervals
- To modify the array in-place, finding pairs or ranges

## Array vs Two Pointer Approach

- In-place transformation generally means modifying the original array using O(1) auxiliary space whereas a copy of the array requires O(n) auxiliary space, so it is generally not considered an in-place algorithm.

Note: Focus on the following three techniques first.

1. Two pointer Technique
2. Single pointer with overwriting.
3. Swapping Technique
