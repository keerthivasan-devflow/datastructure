// Approach 1 - Brute-Force Approach
var middleNode = function (head) {
  let count = 0;
  let curr = head;
  while (curr !== null) {
    curr = curr.next;
    count++;
  }

  let temp = head;
  for (let i = 0; i < Math.floor(count / 2); i++) {
    temp = temp.next;
  }
  return temp;
};

// Approach 2 - Slow and Fast Pointer Approach
// Time Complexity - O(n)
// Space Complexity - O(1)
MyLinkedList.prototype.middleOfLinkedList = function (head) {
  let slow = head;
  let fast = head;
  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
  }
  return slow;
};