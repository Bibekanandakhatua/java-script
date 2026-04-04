let username = "admin";
let password = "1234";

let message;

if (username === "admin" && password === "1234") {
  message = "Login successful - Admin Access Granted";
}
else if (username === "user" && password === "0000") {
  message = "Login successful - User Access Granted";
}
else {
  message = "Invalid Login";
}

console.log(message);