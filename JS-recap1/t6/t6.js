const number = +prompt('Give positive integer');

const table = document.getElementById('result');

for (let i = 1; i <= number; i++) {
  const tr = document.createElement('tr');

  for (let j = 1; j <= number; j++) {
    const td = document.createElement('td');

    let result = i * j;
    td.textContent = `${result}`;

    tr.appendChild(td);
  }

  table.appendChild(tr);
}
