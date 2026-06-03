const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;

const dataPath = path.join(__dirname, 'data', 'users.json');

app.use(express.static(path.join(__dirname, 'public')));

// GET /users - returns full list of users
// Response: 200 JSON array of user objects
app.get('/users', (req, res) => {
  fs.readFile(dataPath, 'utf8', (err, data) => {
    if (err) return res.status(500).json({ error: 'Failed to read users' });
    const users = JSON.parse(data);
    res.json(users);
  });
});

// GET /users/:id - returns a single user by id
// Response: 200 JSON user object if found, 404 if not
app.get('/users/:id', (req, res) => {
  fs.readFile(dataPath, 'utf8', (err, data) => {
    if (err) return res.status(500).json({ error: 'Failed to read users' });
    const users = JSON.parse(data);
    const id = Number(req.params.id);
    const user = users.find(u => u.id === id);
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.json(user);
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
