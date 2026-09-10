const div = document.getElementById('target');

function getCurrentDate() {
  const options = {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  };
  const now = new Date();

  return now.toLocaleDateString('fi-FI', options);
}

const browserInfo = navigator.userAgent;
const osInfo = navigator.userAgentData.platform;
const screenWidth = window.screen.width;
const screenHeight = window.screen.height;
const availWidth = window.screen.availWidth;
const availHeight = window.screen.availHeight;

div.innerHTML = `
  <p>Browser: ${browserInfo}</p>
  <p>Operating system: ${osInfo}</p>
  <p>Screen width: ${screenWidth}</p>
  <p>Screen heigth: ${screenHeight}</p>
  <p>Available width: ${availWidth}</p>
  <p>Available height: ${availHeight}</p>
  <p>Current date and time: ${getCurrentDate()}</p>
`;
