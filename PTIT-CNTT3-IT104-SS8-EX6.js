function findElement(arr, value) {
    return arr.find(function (item) { return item === value; });
}
var numbers = [1, 2, 3, 4, 5];
var fruits = ["apple", "banana", "cherry"];
console.log(findElement(numbers, 3));
console.log(findElement(numbers, 10));
console.log(findElement(fruits, "banana"));
console.log(findElement(fruits, "mango"));
