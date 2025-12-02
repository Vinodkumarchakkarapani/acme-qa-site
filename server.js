const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// API: sample telemetry
app.get('/api/telemetry', (req, res) => {
  res.json({
    timestamp: new Date().toISOString(),
    subsystem: 'binlift',
    metrics: { motor_current: 2.4, encoder_rate: 128, error_codes: [] },
    status: 'OK'
  });
});

// API: contact form submission
app.post('/api/contact', (req, res) => {
  const { name, email, message } = req.body || {};
  if (!name || !email || !message) {
    return res.status(400).json({ message: 'All fields are required.' });
  }
  res.json({ message: `Thanks, ${name}. We’ll reach out at ${email}.` });
});

// IMPORTANT: Avoid wildcard routes that trigger path-to-regexp errors.
// If you need client-side routing later, use a regex:
// app.get(/.*/, (req, res) => {
//   res.sendFile(path.join(__dirname, 'public', 'index.html'));
// });

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});