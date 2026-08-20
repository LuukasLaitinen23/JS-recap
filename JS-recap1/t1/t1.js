const celsius = +prompt('Give temperature in Celcius:');

const fahrenheit = (celsius * 9) / 5 + 32;

const p = document.getElementById('result');
p.textContent = `Temperature in Fahrenheit: ${fahrenheit}`;

