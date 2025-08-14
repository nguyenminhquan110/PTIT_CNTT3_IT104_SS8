
function findFirstEven<T extends number>(arr: T[]): T | undefined {
    return arr.find(item => item % 2 === 0);
}

const nums1 = [1, 3, 5, 8, 10];
const nums2 = [1, 3, 5, 7];

console.log(findFirstEven(nums1));
console.log(findFirstEven(nums2)); 
