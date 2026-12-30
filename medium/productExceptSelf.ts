// function productExceptSelf(nums: number[]): number[] {

//     const result: number[] = [];
//     let all: number = 1;
//     let zero:number = -1;
//     nums.forEach((num, index) => {
//         if (num === 0 && zero === -1)
//             zero = index;
//         else if (num !== 0)
//             all *= num;
//         else
//             all = 0;
//     });
//     nums.forEach((num, index)=>{
//         if (num !== 0 && zero !== -1)
//             result.push(0);
//         else if (num === 0)
//             result.push(all);
//         else
//             result.push(all / num);
//     })
//     return result;
// }


function productExceptSelf(nums: number[]): number[] {
    const result: number[] = [];

    result[0] = 1;
    for (let i = 1; i < nums.length - 1; i++)
    {
        const left = result[i - 1];
        const right = result[i + 1];
        result[i] = left * right;
    }
    result [nums.length - 1] = 
    for( let i = )
    return result;
}


console.log(productExceptSelf([1, 2]));           // [2, 1]
console.log(productExceptSelf([2, 3, 4]));        // [12, 8, 6]
console.log(productExceptSelf([5, 5, 5]));        // [25, 25, 25]
console.log(productExceptSelf([0, 2, 3, 4]));     // [24, 0, 0, 0]
console.log(productExceptSelf([0, 0, 3, 4]));     // [0, 0, 0, 0]
console.log(productExceptSelf([-1, -2, -3]));     // [6, 3, 2]
console.log(productExceptSelf([-2, 3, -4, 5]));   // [-60, 40, -30, 24]
console.log(productExceptSelf([1, 1, 1, 1]));     // [1, 1, 1, 1]
console.log(productExceptSelf([0, 0]));           // [0, 0]
console.log(productExceptSelf([2, 0]));           // [0, 2]
console.log(productExceptSelf([1, 2, 3, 4, 5]));  // [120, 60, 40, 30, 24]