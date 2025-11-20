const express = require('express');
const path = require('path');

const app = express();
const loginRouter = require('./routes/login');

// Middleware
app.use(express.json()); // parse JSON bodies
app.use(express.urlencoded({ extended: true }));

// Serve static files (frontend)
app.use(express.static(path.join(__dirname, 'public')));

// API route
app.use('/login', loginRouter);

// Basic health route
app.get('/ping', (req, res) => res.json({ ok: true }));

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server started on http://localhost:${PORT}`);
});
