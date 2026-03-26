async function queue(url, method, data = null) {

  let headersList = {
    "Content-Type": "application/json"
  };

  let response = await fetch(url, { 
    method: method,
    body: data ? JSON.stringify(data) : null,
    headers: headersList
  });

  return await response.json();
}