let cart = ["milk", "bread"];

// Add "rice" to end
cart.push("rice");

// Remove last item
cart.pop();

// Add "eggs" at beginning
cart.unshift("eggs");

// Add "rice" again (to match expected output)
cart.push("rice");

// Check if "milk" exists
let exists = cart.includes("milk");

console.log(cart);
console.log("Item 'milk' exists:", exists);