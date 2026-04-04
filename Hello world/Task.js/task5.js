let group1 = ["Sita", "Ram"];
let group2 = ["Krishna", "Arjun"];

// Merge arrays
let merged = group1.concat(group2);

// Convert to string
let str = merged.join("-");

// Update "Ram" to "Super Ram"
let index = merged.indexOf("Ram");
if (index !== -1) {
  merged[index] = "Super Ram";
}

console.log("Merged:", merged);
console.log("String:", str);
console.log("Updated:", merged);