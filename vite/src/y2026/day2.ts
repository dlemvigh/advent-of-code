const ALPHABET = "roygbv"

export function part1(input: string): number {
    const digits = input.split("").map(getAlphabetIndex)
    let loops = 0;
    let prevDigit = 0;
    for (let i = 0; i < digits.length; i++) {
        if (prevDigit >= digits[i]) {
            loops++
        }
        prevDigit = digits[i]
    }
    const lastDigit = digits[digits.length - 1]
    console.log("loops:", loops, "lastDigit:", lastDigit)
    return loops * ALPHABET.length + lastDigit
}

function getAlphabetIndex(char: string): number {
    return ALPHABET.indexOf(char)
}

export function part2(input: string): number {
    const sorted = sortChars(input)
    return part1(sorted)
}

const SORT_ALPHA = "rvbgyo"
function sortChars(input: string): string {
    return input.split("").sort((a, b) => SORT_ALPHA.indexOf(a) - SORT_ALPHA.indexOf(b)).join("")
}