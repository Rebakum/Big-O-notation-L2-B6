const arr = ["apple", "banana", "mango", "apple"];
// const set = new Set(arr);
// console.log(set.has("banana")); true
// console.log(set.has("grape")); // false
// set.add("grape"); //Set(4) { 'apple', 'banana', 'mango', 'grape' }
// set.delete("banana"); //Set(2) { 'apple', 'mango' }
// console.log(set);

// set implementation to remove duplicates from an array
const removeDupSet = (arr) => {
  const set = new Set(arr);
  return Array.from(set);
};
console.log(removeDupSet(arr));

//or
//Brut Force
const newArr = [];
const removeDupArr = (arr) => {
  arr.forEach((element) => {
    if (!newArr.includes(element)) {
      newArr.push(element);
    }
  });
  return newArr;
};
console.log(removeDupArr(arr));
