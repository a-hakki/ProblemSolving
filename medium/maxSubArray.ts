
function maxSubArray(nums: number[]): number {


    let currentSum = nums[0];
    let maxSum = nums[0];

    for (let i = 1; i < nums.length; i++) {
        currentSum = Math.max(currentSum + nums[i], nums[i]);
        maxSum = Math.max(maxSum, currentSum);
    }

    return maxSum;
}

console.log(maxSubArray(([5, -10, 4, 6])));
console.log(maxSubArray(([5, -2, 3])));
console.log(maxSubArray(([5, -2, 3, -10, 4])));
console.log(maxSubArray(([-5, 2])));
// console.log(maxSubArray(([])));
// console.log(maxSubArray(([])));
// console.log(maxSubArray(([])));
