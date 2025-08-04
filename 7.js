const express = require('express');

const app = express();

app.use(express.json());

app.post('/users', (req, res) => {
  res.json({ received: req.body });
});

app.listen(4000, () => {
  console.log('Server Running...');
});