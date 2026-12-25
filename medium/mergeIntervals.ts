function merge(intervals: number[][]): number[][] {

    intervals.sort((a, b) => a[0] - b[0] || a[1] - b[1]);

    const result: number[][] = [intervals[0]];
    let next = 0;

    for (let i = 1; i < intervals.length; i++) {
        if (intervals[i][0] <= result[next][1])
            result[next][1] = Math.max(intervals[i][1], result[next][1]);
        else
            result[++next] = intervals[i];
    }

    return result;
}


console.log(merge([[1, 4], [1, 3], [4, 5], [4, 9]]));
console.log(merge([[8, 10], [1, 3], [2, 6]]));
console.log(merge([[1, 10], [2, 3], [4, 5]]));
console.log(merge([[]]));