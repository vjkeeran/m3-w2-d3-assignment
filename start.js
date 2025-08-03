require('dotenv').config();
const mongoose = require('mongoose');
require('./models/Registration'); // final piece of boilerplate: ensure model is loaded

mongoose.connect(process.env.DATABASE, {
  
});

mongoose.connection
  .on('open', () => {
    console.log('Mongoose connection open');
  })
  .on('error', (err) => {
    console.log(`Connection error: ${err.message}`);
  });

const app = require('./app');
const server = app.listen(3000, () => {
  console.log(`Express is running on port ${server.address().port}`);
});
