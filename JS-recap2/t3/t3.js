let numbers = [];

while (true) {
  const input = prompt("Enter a number (or 'done' to finish)");
  if (input === 'done') {
    break;
  } else {
    numbers.push(Number(input));
  }
}

let evenNumbers = [];

for (const number of numbers) {
  if (number % 2 === 0) {
    evenNumbers.push(number);
  }
}

console.log(`Even numbers: ${evenNumbers}`);
