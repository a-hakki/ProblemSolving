function next_derection(der: string): string {
    return (der === "right") ? "down" : (der === "down") ? "left" : (der === "left") ? "up" : "right";
}

function spiralOrder(matrix: number[][]): number[] {

    const result: number[] = [];
    let x = 0;
    let y = 0;
    const mn = matrix.length * matrix[0].length;
    const seen: number[][] = Array.from({ length: matrix.length }, () => Array(matrix[0].length).fill(0));
    let derection = "right";
    for (let i = 0; i < mn; i++) {
        result.push(matrix[y][x]);
        seen[y][x] = 1;

        if (i === mn - 1)
            break;

        while (true) {
            if (derection === "right" && x < matrix[0].length - 1 && !seen[y][x + 1]) {
                x++;
                break;
            }
            else if (derection === "down" && y < matrix.length - 1 && !seen[y + 1][x]) {
                y++;
                break;
            }
            else if (derection === "left" && x > 0 && !seen[y][x - 1]) {
                x--;
                break;
            }
            else if (derection === "up" && y > 0 && !seen[y - 1][x]) {
                y--;
                break;
            }

            derection = next_derection(derection);
        }
    }

    return result;
}

console.log(spiralOrder([
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
]))