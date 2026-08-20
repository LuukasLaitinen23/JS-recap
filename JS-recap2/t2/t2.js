let numbers = [];

for (let i = 0; i < 5; i++) {
  numbers.push(+prompt(`Enter number: ${i + 1}`));
}

console.log(`Numbers: ${numbers}`);

const number = +prompt('Enter a number to search');

if (numbers.includes(number)) {
  console.log(`Number ${number} is found in the array`);
} else {
  console.log(`Number ${number} is not found in the array`);
}

numbers.pop();
console.log(`updated numbers: ${numbers}`);

numbers.sort();
console.log(`sorted numbers ${numbers}`);
