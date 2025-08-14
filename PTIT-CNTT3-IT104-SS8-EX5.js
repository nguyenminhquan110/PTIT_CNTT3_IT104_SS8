function findFirstEven(arr) {
    return arr.find(function (item) { return item % 2 === 0; });
}
var nums1 = [1, 3, 5, 8, 10];
var nums2 = [1, 3, 5, 7];
console.log(findFirstEven(nums1));
console.log(findFirstEven(nums2));
