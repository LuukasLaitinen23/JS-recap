async function post() {
  const payload = {
    name: 'Raimo',
    job: 'web developer',
  };
  const response = await fetch('https://reqres.in/api/users', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
  const data = await response.json();
  console.log(data);
}

post();
