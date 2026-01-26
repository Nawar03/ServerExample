const express = require('express');
const mysql = require('mysql2');
const bodyParser = require('body-parser');
const crypto = require('crypto');

const app = express();
const port = 3000;

app.use(bodyParser.urlencoded({ extended: false }));
app.use(express.static(__dirname));

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'AlmuohiNoolie2003@!', // use your MySQL password if needed
  database: 'userdb'
});

app.get('/hello-user', (req, res) => {
  const sql = 'SELECT * FROM users LIMIT 1';

  db.query(sql, (err, results) => {
    if (err) {
      console.error(err);
      return res.status(500).send('Database error');
    }

    if (results.length === 0) {
      return res.send('No users found');
    }

    const user = results[0];
    res.send(`Hello, ${user.first_name}!`);
  });
});

app.post('/login', (req, res) => {
const username = req.body.username;
const hashedPassword = crypto
.createHash('sha256')
.update(req.body.password)
.digest('hex');
const sql = `
SELECT * FROM users
WHERE username = ? AND password = ?
`;
db.query(sql, [username, hashedPassword], (err, results) => {
if (err) {
console.error(err);
return res.status(500).send('Server error');
}
if (results.length > 0) {
res.send(`Welcome back, ${results[0].first_name}!`);
} else {
res.send('Invalid username or password.');
}
});
});

app.post('/create-user', (req, res) => {
const username = req.body.username;
const hashedPassword = crypto
.createHash('sha256')
.update(req.body.password)
.digest('hex');
const firstName = req.body.first_name;
const lastName = req.body.last_name;
const birthday = req.body.birthday;

const sql = `
INSERT INTO users (username, password, first_name, last_name, birthday)
   VALUES (?, ?, ?, ?, ?)
`;
db.query(sql, [username, hashedPassword, firstName, lastName, birthday], (err, results) => {
if (err) {
  console.error(err);
return res.status(500).send('Server error');
}
res.send('The User has been created successfully.')
});
});



app.use((req, res) => {
  res.status(404).send('Not Found');
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
