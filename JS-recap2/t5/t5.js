function sortArray(numbers, order) {
  if (order === 'asc') {
    const sortedNumbers = numbers.sort((a, b) => a - b);
    return sortedNumbers;
  }
  if (order === 'desc') {
    const sortedNumbers = numbers.sort((a, b) => b - a);
    return sortedNumbers;
  }
}

const numbers = [5, 2, 8, 1, 9];

console.log(sortArray(numbers, 'asc'));
console.log(sortArray(numbers, 'desc'));
