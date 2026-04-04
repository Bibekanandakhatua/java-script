let marks = [35, 80, 90, 45, 60];

// 1. Find index of 90
let index = marks.indexOf(90);
console.log("Index of 90:", index);

// 2. Get first 3 elements
let firstThree = marks.slice(0, 3);
console.log("First 3 Marks:", firstThree);

// 3. Remove failed students (< 40) using loop + splice
for (let i = 0; i < marks.length; i++) {
  if (marks[i] < 40) {
    marks.splice(i, 1);
    i--; // important to handle index shifting
  }
}

console.log("After Removing Failed:", marks);
""
// Optional Challenge: Insert 75 at index 1
marks.splice(1, 0, 75);

console.log("After Inserting 75:", marks);