const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static('public'));

// Set view engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Routes
app.get('/', (req, res) => {
  res.redirect('/practice-test-login');
});

app.get('/practice-test-login', (req, res) => {
  res.render('login', { error: null });
});

app.post('/practice-test-login', (req, res) => {
  const { username, password } = req.body;
  
  if (username === 'student' && password === 'Password123') {
    res.redirect('/logged-in-successfully');
  } else if (username !== 'student') {
    res.render('login', { error: 'Your username is invalid!' });
  } else {
    res.render('login', { error: 'Your password is invalid!' });
  }
});

app.get('/logged-in-successfully', (req, res) => {
  res.render('logged-in-successfully');
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});