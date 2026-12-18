## Linked List Traversal

1. `while (curr)` – Use this when you want to visit every node, including the last node. It's the safest and most complete way to iterate through every node.

2. `while (curr.next)` – Use this when you want to stop at the last node (the last node gets skipped) without moving curr to null. This is useful when you need to access or modify the last node, such as inserting a new node at the end.

3. `while (curr && curr.next)` – Use this condition when you need to update `curr.next = curr.next.next`. This pattern is useful for deleting a node after curr, including a middle node or the last node. It does not automatically identify the middle node that requires additional logic.

4. As a general rule, when a pointer needs to move two steps at a time, checking `fast && fast.next` is the appropriate approach.

5. When you want to delete a node from linked list – Consider a `sentinel node`.

6. `while(curr) vs while(curr !== null)` – Check the difference.

## Slow and Fast Pointer Approach

The Slow and Fast Pointer Approach, also known as the Tortoise and Hare Algorithm, is a two-pointer technique in which two pointers traverse a data structure at different speeds.

## Floyd's Cycle Detection Algorithm (Tortoise and Hare Algorithm)

This is a classic algorithm used in data structures and algorithms to detect cycle in linked lists.

- How the algorithm works?
  - Initialize both pointers at the head of the list.
  - Forward the slow pointer one step at a time and the fast pointer twice.
  - If there is a cycle, the fast pointer will eventually meet the slow pointer.
