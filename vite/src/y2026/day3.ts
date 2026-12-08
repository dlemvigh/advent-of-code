export function part1(input: string): number {
    // Implement the logic for part 1 here

    // parse 2d input to boolean[][]
    const grid = input.trim().split("\n").map(line => line.split("").map(char => char === "#"));
    let count = 0;
    for (let row = 0; row < grid.length - 1; row++) {
        for (let col = 0; col < grid[row].length - 1; col++) {
            if (grid[row][col]) {
                // Implement the logic for counting or processing the '#' squares here
                for (let diff = 1; row + diff < grid.length && col + diff < grid[row].length; diff++) {
                    if (
                        grid[row][col + diff] &&
                        grid[row + diff][col] &&
                        grid[row + diff][col + diff]
                    ) {
                        count++;
                    }
                }
            }
        }
    }

    return count;
}