import {fetchData} from './fetchData.js';

const target = document.querySelector('table');
const modal = document.querySelector('dialog');
const closeModal = document.createElement('button');

closeModal.innerText = 'close';

modal.appendChild(closeModal);

closeModal.addEventListener('click', function () {
  modal.close();
});

const apiURL = 'https://media1.edu.metropolia.fi/restaurant/api/v1';

async function renderRestaurants() {
  const restaurants = await fetchData(`${apiURL}/restaurants`);

  restaurants.sort((a, b) => a.name.localeCompare(b.name));

  for (const restaurant of restaurants) {
    const {_id} = restaurant;

    const name = document.createElement('td');
    name.innerText = restaurant.name;

    const address = document.createElement('td');
    address.innerText = restaurant.address;

    const row = document.createElement('tr');

    row.addEventListener('click', async function () {
      const highlights = document.querySelectorAll('.highlight');
      for (const highlighted of highlights) {
        highlighted.classList.remove('highlight');
      }
      row.classList.add('highlight');
      modal.showModal();

      const menu = await fetchData(`${apiURL}/restaurants/daily/${_id}/fi`);
      let listHTML = '';

      if (menu.courses.length === 0) {
        listHTML = '<li>Ruokalistaa ei ole ilmoitettu</li>';
      } else {
        for (const course of menu.courses) {
          const {name, price, diets} = course;
          listHTML += `
        <li>
          <h4>${name || 'ei ilmoitettu'}</h4>
          <p>Hinta: ${price || 'ei ilmoitettu'}</p>
          <p>Allergeenit: ${diets || 'ei ilmoitettu'}</p>
        </li>
        `;
        }
      }

      const restaurantHTML = `
        <header>
          <h3>${restaurant.name}</h3>
          <p>${restaurant.company}</h3>
        </header>
        <address>
          ${restaurant.address} <br>
          ${restaurant.postalCode} ${restaurant.city} <br>
          ${restaurant.phone} <br>
        </address>
        <div>
          <h3>Päivän ruokalista</h3>
          <ul>
            ${listHTML}
          </ul>
        </div>
      `;
      modal.innerHTML = restaurantHTML;
    });
    row.append(name, address);
    target.append(row);
  }
}

renderRestaurants();
