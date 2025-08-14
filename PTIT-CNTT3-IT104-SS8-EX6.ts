
function findElement<T>(arr: T[], value: T): T | undefined {
    return arr.find(item => item === value);
}

const numbers = [1, 2, 3, 4, 5];
const fruits = ["apple", "banana", "cherry"];

console.log(findElement(numbers, 3));    
console.log(findElement(numbers, 10));   
console.log(findElement(fruits, "banana")); 
console.log(findElement(fruits, "mango"));  
