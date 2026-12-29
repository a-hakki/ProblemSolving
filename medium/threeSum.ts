function threeSum(nums: number[]): number[][] {

    nums.sort((a: number, b: number) => a - b);
    let result = [];
    for (let i = 0; i < nums.length - 2; i++) {
        if (i > 0 && nums[i] === nums[i - 1])
            continue;
        let next = i + 1;
        let end = nums.length - 1;
        let target = nums[i] * -1;
        while (next < end) {
            const sum = nums[next] + nums[end];

            if (sum === target) {
                result.push([nums[i], nums[next], nums[end]]);
                next++;
                end--;

                while (next < end && nums[next] === nums[next - 1])
                    next++;

                while (next < end && nums[end] === nums[end + 1])
                    end--;

            } else (sum > target) ? end-- : next++;
        }
    }
    return result;
}

console.log(threeSum([-1, 0, 1, 2, -1, -4]));
console.log(threeSum([0, 0, 0, 0, 0]));