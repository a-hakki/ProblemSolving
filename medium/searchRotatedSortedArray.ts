function containe(start: number, end: number, target: number): boolean {
    return (target >= start && target <= end);
}

function binarySearch(nums: number[], start: number, end: number, target: number): number {
    while (start <= end) {
        const mid = start + Math.floor((end - start) / 2);

        if (nums[mid] === target) {
            return mid;
        } else if (nums[mid] < target) {
            start = mid + 1;
        } else {
            end = mid - 1;
        }
    }

    return -1;
}

function search(nums: number[], target: number): number {

    let left = 0;
    let right = nums.length - 1;
    while (left <= right) {
        const mid = left + Math.floor((right - left) / 2);

        if (nums[mid] >= nums[left]) {
            if (containe(nums[left], nums[mid], target))
                return binarySearch(nums, left, mid, target);
            else
                left = mid + 1;
        } else if (containe(nums[mid], nums[right], target))
            return binarySearch(nums, mid, right, target);
        else
            right = mid - 1;
    }
    return -1;
}
let nums = [7, 8, 9, 0, 1, 2, 3, 4, 5, 6];

console.log(search(nums, 9)); // 2
console.log(search(nums, 0)); // 3
console.log(search(nums, 6)); // 9
console.log(search(nums, 15)); // -1