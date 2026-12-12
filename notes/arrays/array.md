## Array vs Two Pointer Approach

- In-place transformation generally means modifying the original array using O(1) auxiliary space whereas a copy of the array requires O(n) auxiliary space, so it is generally not considered an in-place algorithm.

Note: Focus on the following three techniques first.

1. Two pointer Technique
2. Single pointer with overwriting.
3. Swapping Technique

## Difference between Recursion and Divide-Conquer Technique

| Recursion                                                  | Divide and Conquer                                                 |
| ---------------------------------------------------------- | ------------------------------------------------------------------ |
| A programming technique.                                   | An algorithmic approach.                                           |
| A function calls itself.                                   | A problem is divided into smaller subproblems.                     |
| Does not necessarily divide a problem into multiple parts. | Typically divides a problem into multiple smaller parts.           |
| May or may not combine results.                            | Combines the results of subproblems to solve the original problem. |

## Recursion vs Loop

A `loop` is used to repeatedly execute a block of code for a specified number of iterations or until a certain condition is met, whereas `recursion` solves a problem by breaking it down into smaller subproblems until a base case is reached and then using the returned results to build the solution to the original problem.

## Brute-Force Approach

A brute force algorithm is a straightforward problem-solving approach that systematically checks every possible solution until the correct one is found.

- Advantages
  - Linear Search
  - Traveling Salesman Problem (TSP)
  - Password Cracking

- Disavantages
  - Exhaustively test every single option.
  - Time complexity will be very high.
  - Simplest approach since it does not require no complex data structures or techniques to find a solution for a problem.
