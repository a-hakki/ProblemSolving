
// function lengthOfLongestSubstring(s: string): number {

//     let str: string = "";
//     let result: number = 0;


//     for (let i = 0; i < s.length; i++) {
//         if (str.includes(s[i]))
//             str = str.substring(str.indexOf(s[i]) + 1);
//         str = str + s[i];
//         result = (str.length > result) ? str.length : result;
//     }

//     return result;
// }


function lengthOfLongestSubstring(s: string): number {

    const seen = new Set<string>();
    let result: number = 0;
    let left = 0;

    for (let i = 0; i < s.length; i++) {
        while (seen.has(s[i])) {
            seen.delete(s[left]);
            left++;
        }
        seen.add(s[i]);
        result = Math.max(result, seen.size);
    }

    return result;
}

console.log(lengthOfLongestSubstring("abcabcbb"));
console.log(lengthOfLongestSubstring("bbbbb"));
console.log(lengthOfLongestSubstring("pwwkew"));
console.log(lengthOfLongestSubstring("abba"));
console.log(lengthOfLongestSubstring(""));
console.log(lengthOfLongestSubstring("abc"));
console.log(lengthOfLongestSubstring("dvdf"));
