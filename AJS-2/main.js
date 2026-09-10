import {fetchData} from './utils.js';
import {baseURL} from './variables.js';
import {restaurantRow, restaurantModal} from './components.js';

const table = document.querySelector('table');
const modal = document.querySelector('dialog');
const closeModal = document.createElement('button');

closeModal.innerText = 'close';

closeModal.addEventListener('click', () => {
  modal.close();
});

const renderRestaurants = async (company) => {
  try {
    const allRestaurants = await fetchData(`${baseURL}/restaurants`);

    let restaurants;
    if (company) {
      restaurants = allRestaurants.filter(
        (restaurant) => restaurant.company === company
      );
    } else {
      restaurants = allRestaurants;
    }

    restaurants.sort((a, b) => a.name.localeCompare(b.name));

    restaurants.forEach((restaurant) => {
      const {_id} = restaurant;

      const row = restaurantRow(restaurant);

      row.addEventListener('click', async () => {
        const highlights = document.querySelectorAll('.highlight');

        highlights.forEach((highlighted) => {
          highlighted.classList.remove('highlight');
        });

        row.classList.add('highlight');

        modal.showModal();

        const menu = await fetchData(`${baseURL}/restaurants/daily/${_id}/fi`);

        modal.innerHTML = restaurantModal(restaurant, menu);
        modal.appendChild(closeModal);
      });
      table.append(row);
    });
  } catch (error) {
    console.error(error);
    table.innerHTML = `
    <tr>
      <td>Could not load restaurants</td>
    </tr>
    `;
  }
};

const filterButtons = document.querySelectorAll('button');

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    table.innerHTML = '';
    if (button.id === 'all') {
      renderRestaurants();
    } else {
      renderRestaurants(button.dataset.company);
    }
  });
});

renderRestaurants();
