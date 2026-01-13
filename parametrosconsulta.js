const express = require('express');
const app = express();
const port = 5000;

// Route handling query parameters
app.get('/search', (req, res) => {
  // Access query parameters using req.query
  const { q, category } = req.query;
  res.send(`Search query: ${q}, Category: ${category || 'none'}, Nombre: ${req.query.nombre}`);
});

app.listen(port, () => {
  console.log(`Example app listening at http://localhost:${port}`);
});