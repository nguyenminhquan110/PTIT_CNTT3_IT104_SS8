function flatten(arr) {
    return arr.reduce(function (acc, curr) { return acc.concat(curr); }, []);
}
var numbers = [[1, 2], [3, 4], [5, 6]];
var fruits = [['apple', 'banana'], ['cherry'], ['date', 'elderberry']];
console.log(flatten(numbers));
console.log(flatten(fruits));
