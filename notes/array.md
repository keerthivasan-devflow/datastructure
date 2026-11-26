## One important distinction

- In-place transformation generally means modifying the original array using O(1) auxiliary space.
- Using a copy of the array requires O(n) auxiliary space, so it is generally not considered an in-place algorithm.
  My suggestion for DSA: Focus on these three techniques first:

1. Two pointers.
2. Single pointer with overwriting.
3. Swapping.

## . Difference between Recursion and Divide and Conquer

Recursion - Divide and Conquer
A programming technique - An algorithmic approach
A function calls itself - A problem is divided into smaller subproblems
Does not necessarily divide into multiple parts - Typically divides into multiple smaller parts
May or may not combine results - Combines subproblem results

## 1. Recursion

- The problem is reduced by 1 in each recursive call.
- Each call waits for the next call to return.
- Finally, the results are calculated while returning.
  This is recursion, but it is not Divide and Conquer.

## 2. Divide and Conquer

Divide and Conquer is an algorithmic approach that follows three steps:

1. Divide: Break a problem into smaller subproblems.
2. Conquer: Solve those smaller subproblems.
3. Combine: Combine their results to get the final answer.
   It commonly uses recursion.
