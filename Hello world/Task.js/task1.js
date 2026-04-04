let marks = {
  math: 85,
  science: 72,
  english: 90
};

let values = Object.values(marks);

let isFail = values.some(mark => mark < 35);

let total = values.reduce((acc, curr) => acc + curr, 0);
let avg = total / values.length;

let grade;
let status;
let distinction;

if (isFail) {
  status = "Fail";
  grade = "Fail";
  distinction = "No";
} else {
  status = "Pass";

  if (avg >= 90) grade = "A+";
  else if (avg >= 75) grade = "A";
  else if (avg >= 60) grade = "B";
  else if (avg >= 50) grade = "C";
  else grade = "Fail";

  distinction = avg >= 75 ? "Yes" : "No";
}
console.log(`Grade: ${grade}, Status: ${status}, Distinction: ${distinction}`);