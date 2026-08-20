const fruits = ['apple', 'banana', 'orange', ' grape', 'kiwi'];

console.log(`Fruits: ${fruits}`);
console.log(`Length of Fruits: ${fruits.length}`);
console.log(`Element at Index 2: ${fruits[2]}`);
console.log(`Last element of fruits: ${fruits[fruits.length - 1]}`);

let vegetables = [];

for (let i = 0; i < 3; i++) {
  vegetables.push(prompt("Enter vegetable"))
}

console.log(`Vegetables: ${vegetables}`)
console.log(`Length of vegetables: ${vegetables.length}`)
