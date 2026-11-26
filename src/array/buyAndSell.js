// Approach 1 - Brute-Force Solution
// Time Complexity - O(n²)
// Space Complexity - O(1)
function buyAndSell(prices) {
  let maxProfit = 0;
  for (let i = 0; i < prices.length - 1; i++) {
    for (let j = i + 1; j < prices.length; j++) {
      minProfit = prices[j] - prices[i];
      if (minProfit > maxProfit) maxProfit = minProfit;
    }
  }
  return maxProfit;
}

// Approach 2 - Optimal Solution
// Time Complexity - O(n)
// Space Complexity - O(1)
function buyAndSell(prices) {
  let minPrice = prices[0];
  let maxProfit = 0;
  for (let i = 1; i < prices.length; i++) {
    let profit = prices[i] - minPrice;
    if (profit > maxProfit) maxProfit = profit;
    if (prices[i] < minPrice) minPrice = prices[i];
  }
  return maxProfit;
}

console.log(buyAndSell([7, 6, 3, 2, 1]));
console.log(buyAndSell([7, 1, 3, 5, 6]));
console.log(buyAndSell([3, 2, 1]));
console.log(buyAndSell([2, 4, 1, 7]));
