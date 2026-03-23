let arr = [2,3,5,7,1,14,9];

console.log("For each");
arr.forEach(x => console.log(x));

console.log("Filtered");
const filterd = arr.filter(x => x > 5);
console.log(filterd);

console.log("Mapped");
const mapd = arr.map(x => x * 5);
console.log(mapd);

console.log("Reduced from 0");
let r = arr.reduce((acc, x) => acc + x, 0);
console.log(r);