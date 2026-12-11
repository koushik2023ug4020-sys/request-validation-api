const express = require('express');
const app = express();
const errorHandler = require('./middleware/errorHandler');

const ticketRoutes = require('./routes/ticketRoutes');

app.use(express.json());

app.get('/test', (req, res) => {
    res.json({
        message: 'Request Validation API is running!'
    });
});

app.use('/api/ticket', ticketRoutes);

app.get('/error-test', (req, res, next) => {
    next(new Error('Something went wrong!'));
});

// Keep malformed JSON errors in the API's JSON response format.
app.use((err, req, res, next) => {
    if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
        return res.status(400).json({
            success: false,
            message: 'Malformed JSON request body'
        });
    }

    return next(err);
});

app.use(errorHandler);

module.exports = app;
app.use(errorHandler);
