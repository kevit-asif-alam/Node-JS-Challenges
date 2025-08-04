const fs = require('fs');

const data = 'Hello this is asif alam.';

fs.writeFile('asif.txt', data, 'utf8', () => {
  console.log('write done.');
});

