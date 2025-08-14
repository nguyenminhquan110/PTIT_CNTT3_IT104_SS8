
function flatten<T>(arr: T[][]): T[] {
    return arr.reduce((acc, curr) => acc.concat(curr), []);
}
const numbers = [[1, 2], [3, 4], [5, 6]];
const fruits = [['apple', 'banana'], ['cherry'], ['date', 'elderberry']];

console.log(flatten(numbers)); 
console.log(flatten(fruits)); 
