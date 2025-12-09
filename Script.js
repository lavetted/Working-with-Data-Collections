// Part 1 Refactored Old Code to a simple code

let str = `ID,Name,Occupation,Age\n42,Bruce,Knight,41\n57,Bob,Fry Cook,19\n63,Blaine,Quiz Master,58\n98,Bill,Doctor’s Assistant,26`;
let rows = str.split("\n");
let csv = rows.map((row) => row.split(","));

console.log(csv);
console.log(str);

// Part 2: Expanding Functionality

let str = `ID,Name,Occupation,Age
42,Bruce,Knight,41
57,Bob,Fry Cook,19
63,Blaine,Quiz Master,58
98,Bill,Doctor’s Assistant,26`;

// Split into rows
let rows = str.split("\n");

// determine number of columns
let numColumns = rows[0].split(",").length;

// Create a 2D array of csv data
let csv = rows.map((row) => row.split(","));

console.log("Number of columns:", numColumns);
console.log(csv);

// Part 3: Transforming Data

let csv2D = [
  ["ID", "Name", "Occupation", "Age"],
  ["42", "Bruce", "Knight", "41"],
  ["57", "Bob", "Fry Cook", "19"],
  ["63", "Blaine", "Quiz Master", "58"],
  ["98", "Bill", "Doctor’s Assistant", "26"],
];

// Extract the header row
let headers = csv2D[0].map((h) => h.toLowerCase());

// Convert each remaining row into an object
let objects = [];

for (let i = 1; i < csv2D.length; i++) {
  let row = csv2D[i];
  let obj = {};

  for (let j = 0; j < headers.length; j++) {
    obj[headers[j]] = row[j];
  }

  objects.push(obj);
}

console.log(objects);

// Part 4: Sorting and Manipulating Data

let people = [
  { id: "42", name: "Bruce", occupation: "Knight", age: "41" },
  { id: "57", name: "Bob", occupation: "Fry Cook", age: "19" },
  { id: "63", name: "Blaine", occupation: "Quiz Master", age: "58" },
  { id: "98", name: "Bill", occupation: "Doctor’s Assistant", age: "26" },
];

// 1. Remove last element
people.pop();

people.splice(1, 0, {
  id: "48",
  name: "Barry",
  occupation: "Runner",
  age: "25",
});

// Add to the end
people.push({
  id: "7",
  name: "Bilbo",
  occupation: "None",
  age: "111",
});

console.log(people);

// Part 5: Full Circle - I just tried join as another way

let people = [
  { id: "42", name: "Bruce", occupation: "Knight", age: "41" },
  { id: "48", name: "Barry", occupation: "Runner", age: "25" },
  { id: "57", name: "Bob", occupation: "Fry Cook", age: "19" },
  { id: "63", name: "Blaine", occupation: "Quiz Master", age: "58" },
  { id: "7", name: "Bilbo", occupation: "None", age: "111" },
];

// Convert back to CSV

// 1. Get headers dynamically
let headers = Object.keys(people[0]);

// 2. Create rows
let rows = people.map((person) => {
  return headers.map((h) => person[h]).join(",");
});

// 3. Build full CSV string
let csv = headers.join(",") + "\n" + rows.join("\n");

console.log(csv);
