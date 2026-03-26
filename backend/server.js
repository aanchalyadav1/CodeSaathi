const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI)
.then(() => console.log('Connected to MongoDB'))
.catch(err => console.error('Could not connect to MongoDB', err));

// Routes
app.get('/', (req, res) => {
  res.json({ message: 'CodeSaathi API is running!' });
});

// User routes (placeholder)
app.get('/api/users', (req, res) => {
  res.json({ message: 'Users endpoint' });
});

// Progress routes (placeholder)
app.get('/api/progress', (req, res) => {
  res.json({ message: 'Progress endpoint' });
});

// Code execution routes
const codeExecutionRoutes = require('./routes/codeExecution');
app.use('/api', codeExecutionRoutes);

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
