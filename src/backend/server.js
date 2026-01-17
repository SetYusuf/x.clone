const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const jwt = require('jsonwebtoken');

const app = express();
const PORT = process.env.PORT || 7000;
const SECRET_KEY = 'your_secret_key';

app.use(cors());
app.use(bodyParser.json());

// In-memory users and posts storage (replace with DB in production)
const users = [];
const posts = [];

// User registration
app.post('/api/signup', (req, res) => {
  const { username, email, password } = req.body;
  if (users.find(u => u.email === email)) {
    return res.status(400).json({ message: 'Email already exists' });
  }
  const newUser = { id: users.length + 1, username, email, password };
  users.push(newUser);
  res.status(201).json({ message: 'User registered successfully' });
});

// User login
app.post('/api/login', (req, res) => {
  const { email, password } = req.body;
  const user = users.find(u => u.email === email && u.password === password);
  if (!user) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }
  const token = jwt.sign({ userId: user.id }, SECRET_KEY, { expiresIn: '1h' });
  res.json({ token, username: user.username });
});

// Middleware to authenticate JWT token
function authenticateToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  if (!token) return res.sendStatus(401);

  jwt.verify(token, SECRET_KEY, (err, user) => {
    if (err) return res.sendStatus(403);
    req.user = user;
    next();
  });
}

// Create a post
app.post('/api/posts', authenticateToken, (req, res) => {
  const { content } = req.body;
  const newPost = { id: posts.length + 1, userId: req.user.userId, content, createdAt: new Date() };
  posts.push(newPost);
  res.status(201).json(newPost);
});

// Get timeline posts
app.get('/api/posts', authenticateToken, (req, res) => {
  // For simplicity, return all posts sorted by createdAt desc
  const sortedPosts = posts.sort((a, b) => b.createdAt - a.createdAt);
  res.json(sortedPosts);
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
