const express = require('express');
const connectDB = require('./config/db');

const app = express();

// middleware
app.use(express.json());

// connect DB
connectDB();


app.get('/test', (req, res) => {
  res.send('Test OK');
});

// routes
app.use('/api/brands', require('./routes/brandRoutes'));

// server start
app.listen(5000, () => {
  console.log('Server running');
});
