console.log("=================Part 1: Thinking Functionally=========================")

// Take an array of numbers and return the sum.
const number = [10, 20, 30, 40, 50, 60, 70];
let sum = 0;
number.forEach((el)=> sum += el);

console.log(sum+' Sum');

// Take an array of numbers and return the average.
const average = number.reduce((sum, num) => sum + num, 0) / number.length;

console.log(average+ ' average');

// Take an array of strings and return the longest string.

let movies = [ 'Spaceballs', 'The Sting', 'Alien', 'Interstellar', 'Contact'];
const longest = movies.reduce((a, b) => a.length >= b.length ? a : b);

console.log(longest);

// Take an array of strings, and a number and return an array of the strings that 
// are longer than the given number. 

const words = ["spray", "elite", "exuberant", "destruction", "present"];

const result = words.filter((word) => word.length > 6);

console.log(result);


console.log("=================Part 2: Thinking Methodically=========================")

const employees = [{ id: "42", name: "Bruce", occupation: "Knight", age: "41" },
{ id: "48", name: "Barry", occupation: "Runner", age: "25" },
{ id: "57", name: "Bob", occupation: "Fry Cook", age: "19" },
{ id: "63", name: "Blaine", occupation: "Quiz Master", age: "58" },
{ id: "7", name: "Bilbo", occupation: "None", age: "111" }]

// Use callback functions alongside Array methods to accomplish the following:
// Sort the array by age.
// Filter the array to remove entries with an age greater than 50.

const results = employees
  .sort((a, b) => Number(a.age) - Number(b.age))
  .filter(emp => Number(emp.age) <= 50);

console.log(results);
// Expected output: Array [2, 8, 18, 32]

// Map the array to change the “occupation” key to “job” and increment every age by 1.
// Use the reduce method to calculate the sum of the ages.
// Then use the result to calculate the average age.

console.log("===========Part 3: Thinking Critically====================")

// For this section, develop functions that accomplish the following:
// Take an object and increment its age field.
function addAge(person) {
if (typeof person.age !== 'undefined') { //Using !== 'undefined' with typeof is safer
  person.age = Number(person.age) + 1; //ensures the age is treated as a number, even if stored as a string.
}
return person;
}

let employee = { id: "42", name: "Bruce", occupation: "Knight", age: "41" };
addAge(employee);
console.log(employee.age,'Age'); // Output should be: 42   

// Take an object, make a copy, and increment the age field of the copy. Return the copy.
function copyAndAdd(person) {
  const copy = { ...person }; {//trying to make a parameter that copies an object
    if (typeof copy.age !== 'undefined') { //Only to modify the copy, not the original person.
      copy.age = Number(copy.age) + 1;
    }
    return copy;
  }
}

const updated = copyAndAdd(employee);
console.log(updated.age, 'Updated Age'); 
console.log(employee.age, 'Original Age'); 


// For each of the functions above, if the object does not yet contain an age field, 
// create one and set it to 0. Also, add (or modify, as appropriate) an updated_at 
// field that stores a Date object with the current time.
// Thought experiment: since the Date object is an object, what would happen if we modified
// it in the copy of the object created in the second function using setTime() or another method?
// How could we circumvent potentially undesired behavior?


console.log("===========Part 4: Thinking Practically====================")

// Practical application of these concepts varies greatly in industry, but the core foundations 
// are the same: functions handle repeated, specialized tasks, and methods are functions attached 
// to specific types of objects.
// The Skills-Based Assessment (SBA) for this module will have you work on a real-world example 
// that employs all of the tools you have learned thus far. To prepare for it, revisit your
// previous work as described below.


console.log("==================Part 5: Thinking Back======================")

// Once you have completed the tasks outlined above, take any extra time you may have to revisit 
// your previous JavaScript assignments. 
// How many of the scripts could be turned into functions?
// What would the parameters look like? What kind of returns should they have?
// Could you package your code into even smaller blocks, creating helper functions?
// What else could be changed to optimize the code, knowing what you now know?
// Explore, experiment, and experience the magic of reusable code!