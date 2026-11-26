let name: string = "Nimra";
let age: number = 23;
let isStudent: boolean = true;

console.log("Name:", name);
console.log("Age:", age);
console.log("Student:", isStudent);

function greet(person: string): string {
  return `Hello ${person}, Welcome to TS learning`;
}

const username: string = "Nimra";
console.log(greet(username));
