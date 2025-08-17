// server.js

const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000; // tum chaaho toh isse .env mein bhi rakh sakte ho

// Set EJS as the template engine
app.set('view engine', 'ejs');

// Set views folder
app.set('views', path.join(__dirname, 'views'));

// Set public folder for CSS/JS/images
app.use(express.static(path.join(__dirname, 'public')));

// Home route
app.get('/', (req, res) => {
    res.render('home'); // views/home.ejs
});


app.get('/login', (req, res) => {
    res.render('login');
});

app.get('/signup', (req, res) => {
    res.render('signup'); 
});


// Start the server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});

// Handle form submit (POST)
app.use(express.urlencoded({ extended: true }));

app.post('/login', (req, res) => {
    const { username, password } = req.body;
    console.log('Login:', username, password);
    // baad mein login logic lagayenge
    res.redirect('/');
});

app.post('/signup', (req, res) => {
    const { username, password } = req.body;
    console.log('Signup:', username, password);
    // baad mein database mein user save karenge
    res.redirect('/login');
});