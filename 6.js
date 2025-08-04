const express = require('express');

const app = express();

app.get('/users/:id', (req, res) => {
  res.send(`User ID: ${req.params.id}`);
});

app.listen(4000, () => {
  console.log('Server Running...');
});