const express = require('express');

const app = express();

app.get('/users', (req, res) => {
  res.json(['Asif', 'Binod', 'Chandu']);
});

app.listen(4000, () => {
  console.log('Server Running...');
});
