import {fetchData} from './utils.js';
import {baseURL} from './variables.js';
import {restaurantRow, restaurantModal} from './components.js';

const target = document.querySelector('table');
const modal = document.querySelector('dialog');
const closeModal = document.createElement('button');

closeModal.innerText = 'close';

closeModal.addEventListener('click', () => {
  modal.close();
});

const renderRestaurants = async () => {
  const restaurants = await fetchData(`${baseURL}/restaurants`);

  restaurants.sort((a, b) => a.name.localeCompare(b.name));

  for (const restaurant of restaurants) {
    const {_id} = restaurant;

    const row = restaurantRow(restaurant);

    row.addEventListener('click', async () => {
      const highlights = document.querySelectorAll('.highlight');
      for (const highlighted of highlights) {
        highlighted.classList.remove('highlight');
      }
      row.classList.add('highlight');
      modal.showModal();

      const menu = await fetchData(`${baseURL}/restaurants/daily/${_id}/fi`);

      modal.innerHTML = restaurantModal(restaurant, menu);
      modal.appendChild(closeModal);
    });
    target.append(row);
  }
};

renderRestaurants();
