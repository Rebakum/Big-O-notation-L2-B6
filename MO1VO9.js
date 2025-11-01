function generateSimData(size) {
  const itemPool = [
    "Apple",
    "Banana",
    "Orange",
    "Grapes",
    "Mango",
    "Pineapple",
    "Strawberry",
    "Blueberry",
    "Watermelon",
    "Peach",
    "Apple",
    "Orange",
    "Cherry",
  ];
  const generatedData = [];
  for (let i = 0; i < size; i++) {
    const randomIndex = Math.floor(Math.random() * itemPool.length);
    generatedData.push(itemPool[randomIndex]);
  }
  return generatedData;
}
const hugeDataSet = generateSimData(8000000);
console.log("Data size", hugeDataSet.length);

//Brute Force Approach

const arrStartTime = performance.now();

const removeDuplicatesArray = (arr) => {
  const newArray = [];

  arr.forEach((element) => {
    if (!newArray.includes(element)) {
      newArray.push(element);
    }
  });
  return newArray;
};
console.log(removeDuplicatesArray(hugeDataSet));
const arrEndTime = performance.now();
console.log(`Array Implementation took ${arrEndTime - arrStartTime}ms`);

//set Implementation
const setStartTime = performance.now();
const removeDupSet = (arr) => {
  const set = new Set(arr);
  return Array.from(set);
};
console.log(removeDupSet(hugeDataSet));
const setEndTime = performance.now();
console.log(`Set Implement took ${setEndTime - setStartTime}ms`);
