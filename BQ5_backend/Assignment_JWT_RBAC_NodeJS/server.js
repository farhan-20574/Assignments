require('dotenv').config();
const express = require('express');
const jwt = require('jsonwebtoken');

const app = express();
const PORT = process.env.PORT || 3000;

const SECRET_KEY = process.env.JWT_SECRET;

// Middleware to parse incoming JSON request bodies
app.use(express.json());



// Basic GET route
app.get('/', (req, res) => {
  res.send('Server is running!');
});

// Example JSON API route
app.get('/api/status', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date() });
});

// Example POST route
app.post('/api/data', (req, res) => {
  const receivedData = req.body;
  res.status(201).json({
    message: 'Data received successfully',
    data: receivedData
  });
});

// Start listening for requests
app.listen(PORT, () => {
  console.log(`Server listening at http://localhost:${PORT}`);
});
