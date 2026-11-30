const express = require('express');
const app = express();

// Middleware
app.use(express.json());



const authRoutes = require('./routes/auth.route');
const universityRoutes = require('./routes/university.route');

app.use('/api/v1/auth', authRoutes);
app.use('/api/v1', universityRoutes);

// 404 handler
app.use((req, res, next) => {
    const AppError = require("./utils/AppError");
    next(AppError(`Route ${req.originalUrl} not found`, 404));
});

// Global error handler
const errorHandler = require("./middleware/error.middleware");
app.use(errorHandler);

module.exports = app;