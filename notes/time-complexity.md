## Types of Asymptotic Notations

- **Big-O** → Upper bound (worst-case). Example: Quicksort worst case is \(O(n^2)\).
- **Big-Ω** → Lower bound (best-case). Example: Linear search best case is \(\Omega(1)\).
- **Big-Θ** → Tight bound (average-case). Example: Mergesort is \(\Theta(n \log n)\).

---

## Common Complexity Classes

| **Notation**   | **Name**    | **Example Algorithms**            |
| -------------- | ----------- | --------------------------------- |
| **O(1)**       | Constant    | Hash table lookup, stack push/pop |
| **O(log n)**   | Logarithmic | Binary search                     |
| **O(n)**       | Linear      | Single pass scan                  |
| **O(n log n)** | Log-linear  | Mergesort, Heapsort               |
| **O(n²)**      | Quadratic   | Bubble sort, selection sort       |
| **O(2^n)**     | Exponential | Subset enumeration                |
| **O(n!)**      | Factorial   | Naive Traveling Salesman Problem  |

---
