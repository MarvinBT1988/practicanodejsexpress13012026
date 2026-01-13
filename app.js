const express = require('express');
const app = express();
const port = 5000;

// Route with parameters
app.get('/users/:userId/:libro', (req, res) => {
  // Access parameters using req.params 
 // const userId = req.params.userId;
  const {userId,libro} = req.params; // Destructuring assignment}
  res.send(`User ID: ${userId}, Libro: ${libro}`);
});

app.listen(port, () => {
  console.log(`Example app listening at http://localhost:${port}`);
});