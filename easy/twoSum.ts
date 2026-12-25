
// function twoSum(nums: number[], target: number): number[] {

//     const result = new Array<number>(2).fill(0);
//     for (let i = 0; i < nums.length - 1; i++) {
//         for (let j = i + 1; j < nums.length; j++) {
//             if (nums[i] + nums[j] === target) {
//                 result[0] = i;
//                 result[1] = j;
//             }
//         }
//     }
//     return result;
// }

function twoSum(nums: number[], target: number): number[] {

    const result = new Array<number>(2).fill(0);

    let comp = new Map<number, number>()
    nums.forEach((num, index) => {
        const complement = target - num;
        const previousIndex = comp.get(complement);

        if (previousIndex !== undefined) {
            result[0] = previousIndex;
            result[1] = index;
        } else {
            comp.set(num, index);
        }
    });

    return result;
}

console.log(twoSum([2, 7, 11, 15], 22))

