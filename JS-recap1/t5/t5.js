const number = +prompt('Give positive integer');

let result = 0;

for (let i = 1; i <= number; i++) {
  result += i;
}

const p = document.getElementById('result');
p.textContent = `Sum is: ${result}`;
