
const express = require('express');
const app = express();

const errorHandler = require('./middleware/errorHandler');
const ticketRoutes = require('./routes/ticketRoutes');

app.use(express.json());

app.get('/', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'Welcome to the Request Validation API!',
        endpoints: {
            health: '/test',
            tickets: {
                create: 'POST /api/ticket',
                getAll: 'GET /api/ticket',
                update: 'PUT /api/ticket/:id',
                delete: 'DELETE /api/ticket/:id'
            }
        }
    });
});




app.get('/test', (req, res) => {
    res.json({
        success: true,
        message: 'Request Validation API is running!'
    });
});


app.use('/api/ticket', ticketRoutes);


app.use((err, req, res, next) => {
    if (
        err instanceof SyntaxError &&
        err.status === 400 &&
        'body' in err
    ) {
        return res.status(400).json({
            success: false,
            message: 'Malformed JSON request body'
        });
    }

    next(err);
});


app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'Route not found'
    });
});



app.use(errorHandler);

module.exports = app;
