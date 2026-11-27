const express = require('express');
const jwt = require('jsonwebtoken');

const app = express();
const PORT = process.env.PORT || 3000;


// Middleware to parse incoming JSON request bodies
app.use(express.json());

const SECRET_KEY = process.env.JWT_SECRET;

// 1. Generate a Token (e.g., inside a login route)
app.post('/login', (req, res) => {
  // Replace this with real user database validation
  const user = { id: 1, username: 'alex' };

  // Sign token with payload, secret, and expiration
  const token = jwt.sign(user, SECRET_KEY, { expiresIn: '1h' });

  res.json({ token });
});

// 2. Middleware to Verify Token
function authenticateToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  // Extract token from "Bearer <token>"
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) return res.sendStatus(401); // Unauthorized

  jwt.verify(token, SECRET_KEY, (err, decodedUser) => {
    if (err) return res.sendStatus(403); // Forbidden (invalid or expired)
    req.user = decodedUser;
    next();
  });
}

// 3. Protected Route
app.get('/profile', authenticateToken, (req, res) => {
  res.json({ message: 'Access granted', user: req.user });
});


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
