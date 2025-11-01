// const firstArray = [];
// const secondArray = [];
// for (let i = 0; i < 600000; i++) {
//   if (i < 300000) {
//     firstArray.push(i);
//   }
//   secondArray.push(i);
// }
// console.log("First Array", firstArray.length);
// console.log("Second Array", secondArray.length);

// console.time("map1");
// const firstUserList = firstArray.map((number) => ({ userId: number }));
// console.timeEnd("map1");
// console.time("map2");
// const secondUserList = secondArray.map((number) => ({ userId: number }));
// console.timeEnd("map2");

const firstArray = [];
const secondArray = [];
for (let i = 0; i < 600000; i++) {
  if (i < 300000) {
    firstArray.push(i);
  }
  secondArray.push(i);
}
console.log("First Array", firstArray.length);
console.log("Second Array", secondArray.length);

const firstUserList = firstArray.map((number) => ({ userId: number }));

const secondUserList = secondArray.map((number) => ({ userId: number }));
console.time("find");
// const user = secondUserList.find((user) => user.userId === 500000);or
const user = secondUserList[300000];

console.timeEnd("find");
