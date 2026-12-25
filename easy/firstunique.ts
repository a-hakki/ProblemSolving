
// function firstUniqueChar(s: string): number {
//     const arr = new Array<number>(26).fill(0);
//     if (!s)
//         return (-1);
//     [...s].forEach((char, index) => {
//         arr[char.charCodeAt(0) - 97]++;
//     });
//     for (let i = 0; i < [...s].length; i++)
//     {
//         if (arr[[...s][i].charCodeAt(0) - 97] === 1)
//             return i;
//     }
//     return (-1)
// }


function firstUniqueChar(s: string): number {
    const arr = new Array<number>(26).fill(0);
    if (!s)
        return (-1);
    for (let i = 0; i < s.length; i++) {
        arr[s.charCodeAt(i) - 97]++;
    }
    for (let i = 0; i < s.length; i++) {
        if (arr[s.charCodeAt(i) - 97] === 1)
            return i;
    }
    return (-1)
}


let s: string = process.argv[2];
console.log(firstUniqueChar(s))
