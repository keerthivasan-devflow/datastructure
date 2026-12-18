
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

## Recursion

divide and conquer (logarithmic time complexity takes)

- merge sort
- binary search
- tree

recursion on string

- palindrome, remove characters, different ways to add parantheses
  Example

function(s, l, r){
if(s[l]!==s[r]){
return false
}
r--
l++
}

using recursion
function(s, l, r){
if(s[l]!==s[r]){
return false
}
return function(s, r-1, l+1)

recursive stack or linked list