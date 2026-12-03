// TODO: Create a multiline string using template literals
const welcomeMessage = `Welcome to Module 1: Front-End Web Development!
Today we are practicing modern ES6+ JavaScript features:
- Template literals for clean multiline text and interpolation
- Arrow functions for concise syntax`;

console.log("Multiline String");
console.log(welcomeMessage);


// TODO: Create a function that uses template literals for HTML generation
const createUserCard = (name, role, course) => {
  return `
    <div class="user-card">
      <h2>${name}</h2>
      <p><strong>Role:</strong> ${role}</p>
      <p><strong>Course:</strong> ${course}</p>
    </div>
  `;
};

console.log("Generated HTML");
console.log(createUserCard("Tau-Ha", "Trainee", "Front-End Web Development"));


// TODO: Convert regular functions to arrow functions
const calculateArea = (width, height) => width * height;

const greet = user => `Hello, ${user}!`;

console.log("Arrow Functions");
console.log("Area (5 x 10):", calculateArea(5, 10));
console.log(greet("Tau-Ha"));


// TODO: Use arrow functions with array methods
const scores = [55, 72, 88, 41, 95, 67];


const passingScores = scores.filter(score => score >= 60);


const boostedScores = passingScores.map(score => score + 5);

const totalScore = boostedScores.reduce((sum, score) => sum + score, 0);

console.log(" Array Methods with Arrow Functions");
console.log("Original scores:", scores);
console.log("Passing scores:", passingScores);
console.log("Boosted scores:", boostedScores);
console.log("Total boosted score:", totalScore);