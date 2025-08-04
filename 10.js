const express = require('express');

const app = express();

app.use((req, res) => {
  res.status(404).send('404 Not Found');
});

app.listen(4000, () => {
  console.log('Server Running...');
});