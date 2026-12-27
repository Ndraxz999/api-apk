const express = require('express');
const app = express();
app.use(express.json());

const users = [
  { username: 'Ndraxz', password: 'Ndraxzdev999', role: 'developer', expiredDate: '9999-09-09' }
];

app.get('/', (req, res) => {
  res.json({ status: true, message: 'API jalan' });
});

app.post('/login', (req, res) => {
  const { username, password } = req.body;
  const user = users.find(u => u.username === username && u.password === password);
  if (!user) return res.json({ status: false, message: 'Username/password salah' });
  res.json({ status: true, username: user.username, role: user.role, expiredDate: user.expiredDate });
});

app.listen(process.env.PORT || 3000);
