export const restaurantRow = (restaurant) => {
  const row = document.createElement('tr');

  const name = document.createElement('td');
  name.innerText = restaurant.name;

  const address = document.createElement('td');
  address.innerText = restaurant.address;

  row.append(name, address);

  return row;
};

export const restaurantModal = (restaurant, menu) => {
  let menuHTML = '';
  if (menu.courses.length === 0) {
    menuHTML = '<li>Ruokalistaa ei ole ilmoitettu</li>';
  } else {
    menu.courses.forEach((course) => {
      const {name, price, diets} = course;
      menuHTML += `
        <li>
          <h4>${name || 'ei ilmoitettu'}</h4>
          <p>Hinta: ${price || 'ei ilmoitettu'}</p>
          <p>Allergeenit: ${diets || 'ei ilmoitettu'}</p>
        </li>
        `;
    });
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
            ${menuHTML}
          </ul>
        </div>
      `;
  return restaurantHTML;
};
