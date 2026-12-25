
function opp(s: string): string {
    return (s === ")") ? "(" : (s === "}") ? "{" : "[";
}

function isValid(s: string): boolean {

    const stack: string[] = [];


    for (let i = 0; i < s.length; i++) {
        if ("{([".includes(s[i]))
            stack.push(s[i]);
        else if (stack.at(-1) === opp(s[i]))
            stack.pop();
        else
            return false
    }
    return (stack.length === 0);
}


console.log(isValid("()"));
console.log(isValid("()[]{}"));
console.log(isValid("(}"));
console.log(isValid("([)]"));
console.log(isValid("{[]}"));
console.log(isValid("((("));