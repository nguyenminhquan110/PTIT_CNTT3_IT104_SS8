function reverseArray<T>(arr: T[]): T[] {
    return arr.slice().reverse();
}

const numbers = [1, 2, 3, 4, 5];
const strings = ["apple", "banana", "cherry"];
const booleans = [true, false, true];

console.log(reverseArray(numbers));   
console.log(reverseArray(strings));   
console.log(reverseArray(booleans)); 
