const x1 = +prompt('Give x coordinate of first point');
const y1 = +prompt('Give y coordinate of first point');
const x2 = +prompt('Give x coordinate of second point');
const y2 = +prompt('Give y coordinate of second point');

const distance = Math.sqrt(Math.pow(x2 - x1, 2) + Math.pow(y2 - y1, 2));

const p = document.getElementById('result');
p.textContent = `Distance between points: ${distance}`;
