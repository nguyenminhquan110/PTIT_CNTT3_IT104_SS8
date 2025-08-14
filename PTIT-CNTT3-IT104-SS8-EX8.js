var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
function partialUpdate(obj, updates) {
    return __assign(__assign({}, obj), updates);
}
var person = { name: 'Alice', age: 30, job: 'Developer' };
console.log(partialUpdate(person, { age: 31 }));
console.log(partialUpdate(person, { name: 'Bob', job: 'Designer' }));
