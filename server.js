const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

app.get('/api/products', (req, res) => {
  res.json([
    { name: 'Smart Watch', price: 2999, image: 'product-1.jpg' },
    { name: 'Bluetooth Speaker', price: 1499, image: 'product-2.jpg' },
    { name: 'Eco Water Bottle', price: 499, image: 'product-3.jpg' },
    { name: 'Wireless Earbuds', price: 1999, image: 'product-4.jpg' }
  ]);
});

app.post('/api/contact', (req, res) => {
  const { name, email, message } = req.body || {};
  if (!name || !email || !message) {
    return res.status(400).json({ message: 'All fields are required.' });
  }
  res.json({ message: `Thanks, ${name}. We’ll reach out at ${email}.` });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});