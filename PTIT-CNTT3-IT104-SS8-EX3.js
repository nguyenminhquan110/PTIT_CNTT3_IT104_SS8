function reverseArray(arr) {
    return arr.slice().reverse();
}
var numbers = [1, 2, 3, 4, 5];
var strings = ["apple", "banana", "cherry"];
var booleans = [true, false, true];
console.log(reverseArray(numbers));
console.log(reverseArray(strings));
console.log(reverseArray(booleans));
