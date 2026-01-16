const apiUrl = 'http://localhost:3000/api/clients';

async function postClient(clientObj) {
  await fetch(apiUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(clientObj)
  });
};

async function getClientsArr() {
  const response = await fetch(`${apiUrl}`);
  const arr = await response.json();
  return arr;
};

async function getClient(clientId) {
  const response = await fetch(`${apiUrl}/${clientId}`, {
    method: 'GET',
    headers: { 'Content-Type': 'application/json' },
  });
  const client = await response.json();
  return client;
}

async function patchClient(clientObj, clientId) {
  const response = await fetch(`${apiUrl}/${clientId}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name: clientObj.name,
      surname: clientObj.surname,
      lastName: clientObj.lastName,
      contacts: clientObj.contacts
    })
  });
  const client = await response.json();
  return client;
}


async function searchClient(clientId) {
  const response = await fetch(`${apiUrl}?search=${clientId}`);
  const arr = await response.json();
  return arr
}

async function deleteClient(clientId) {
  const response = await fetch(`${apiUrl}/${clientId}`, {
    method: 'DELETE',
  });
  if (response.status === 404) {
    console.log('Не удалось удалить клиента, так как его не существует');
  };
};

export {getClientsArr as getArr, searchClient as search, postClient as post, deleteClient, getClient, patchClient as patch};
