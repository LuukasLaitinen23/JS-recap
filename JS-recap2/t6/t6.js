let movies = [];

while (true) {
  const title = prompt("Enter movie title (or 'done' to finish)");

  if (title === 'done') {
    break;
  }

  const rating = +prompt('Enter movie rating');

  movies.push({title: title, rating: rating});
}

const table = document.getElementById('result');

for (const movie of movies) {
  const tr = document.createElement('tr');

  const title = document.createElement('td');
  title.textContent = movie.title;

  const rating = document.createElement('td');
  rating.textContent = movie.rating;

  tr.appendChild(title);
  tr.appendChild(rating);

  table.appendChild(tr);
}
