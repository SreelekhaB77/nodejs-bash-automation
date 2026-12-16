
const express = require('express');

const app = express();
const PORT = 3000;

// Middleware to parse JSON
app.use(express.json());

// Basic request logging middleware
app.use((req, res, next) => {
    console.log(
        `${new Date().toISOString()} - ${req.method} ${req.url}`
    );
    next();
});

// Mock users data
const users = [
    { id: 1, name: 'Alex', role: 'DevOps Engineer' },
    { id: 2, name: 'Stevesmith', role: 'Dev' },
    { id: 3, name: 'Williams', role: 'Dev' }
];

// Health endpoint
app.get('/health', (req, res) => {
    res.status(200).json({
        status: 'UP',
        message: 'API is running successfully'
    });
});

// Users endpoint
app.get('/users', (req, res) => {
    res.status(200).json({
        success: true,
        count: users.length,
        data: users
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
