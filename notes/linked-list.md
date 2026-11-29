## Linked List Traversal

1. `while (curr !== null)` – Use this when you want to visit every node, including the last node. It’s the safest and most complete way to iterate through every node.

2. `while (curr.next !== null)` – Use this when you want to stop at the last node without moving to null.

## Slow and Fast Pointer Approach

The Slow and Fast Pointer Approach, also known as the Tortoise and Hare Algorithm, is a two-pointer technique in which two pointers traverse a data structure at different speeds.

`while (fast && fast.next)` – If both `fast` and `fast.next` are truthy (not `null`, `undefined`, or `any other falsy value`) then execute the body of the while statements otherwise, the loop terminates.

## Floyd’s Cycle Detection Algorithm

This (also known as the Tortoise and Hare Algorithm) is a classic algorithm used in data structures and algorithms (DSA) to detect cycle. Most commonly in linked lists.

- How the algorithm works?
  - Initialize both pointers at the head of the list.
  - Forward the slow pointer one step at a time and the fast pointer twice.
  - If there is a cycle, the fast pointer will eventually meet the slow pointer.

## Hints

1. See example of intersection of two linked list – `while(headB)` to add all nodes from list B. If you use
   `while(headB.next != null)`, the last node gets skipped.

2. Whenever we update `curr.next = curr.next.next` – Check the condition of `while(curr && curr.next)`. This works for deleting the middle element

3. Whenever want to delete a node from linked list, consider a `sentinel node`. This heps us to make our life more easier.
