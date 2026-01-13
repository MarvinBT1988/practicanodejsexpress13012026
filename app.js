const express = require('express');
const app = express();
const port = 5000;

// Respond to GET request on the root route

app.get('/', (req, res) => {
  res.send('GET request to the homepage');
});

// Respond to POST request on the root route
app.post('/', (req, res) => {
  res.send('POST request to the homepage');
});

// Respond to GET request on the /about route
app.get('/about', (req, res) => {
  res.send('About page');
});



// Start the server
app.listen(port, () => {
  console.log(`Example app listening at http://localhost:${port}`);
});