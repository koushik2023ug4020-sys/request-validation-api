
const request = require('supertest');
const app = require('../src/app');
const ticketRepository = require('../src/repositories/ticketRepository');

describe('Ticket API', () => {

    beforeEach(() => {
        ticketRepository.resetTickets();
    });

    // 1. Create ticket
    test('should create a ticket successfully', async () => {
        const response = await request(app)
            .post('/api/ticket')
            .send({
                title: 'Test Ticket',
                description: 'Testing with Jest',
                priority: 'high'
            });

        expect(response.statusCode).toBe(201);
        expect(response.body.success).toBe(true);
        expect(response.body.data.title).toBe('Test Ticket');
    });

    // 2. Reject ticket without title
    test('should reject a ticket without a title', async () => {
        const response = await request(app)
            .post('/api/ticket')
            .send({
                description: 'Testing validation',
                priority: 'high'
            });

        expect(response.statusCode).toBe(400);
        expect(response.body.success).toBe(false);
    });

    // 3. Fetch all tickets
    test('should fetch all tickets', async () => {
        const response = await request(app)
            .get('/api/ticket');

        expect(response.statusCode).toBe(200);
        expect(response.body.success).toBe(true);
        expect(Array.isArray(response.body.data)).toBe(true);
    });

    // 4. Update existing ticket
    test('should update an existing ticket', async () => {

        const created = await request(app)
            .post('/api/ticket')
            .send({
                title: 'Original ticket',
                description: 'Original description',
                priority: 'low'
            });

        const ticketId = created.body.data.id;

        const response = await request(app)
            .put(`/api/ticket/${ticketId}`)
            .send({
                title: 'Updated ticket',
                description: 'Updated description',
                priority: 'medium'
            });

        expect(response.statusCode).toBe(200);
        expect(response.body.success).toBe(true);
        expect(response.body.data.title).toBe('Updated ticket');
    });

    // 5. Delete existing ticket
    test('should delete an existing ticket', async () => {

        const created = await request(app)
            .post('/api/ticket')
            .send({
                title: 'Ticket to delete',
                description: 'Testing deletion',
                priority: 'medium'
            });

        const ticketId = created.body.data.id;

        const response = await request(app)
            .delete(`/api/ticket/${ticketId}`);

        expect(response.statusCode).toBe(200);
        expect(response.body.success).toBe(true);
        expect(response.body.message).toBe('Ticket deleted successfully');
    });

    // 6. Delete nonexistent ticket
    test('should return 404 when ticket does not exist', async () => {
        const response = await request(app)
            .delete('/api/ticket/999');

        expect(response.statusCode).toBe(404);
        expect(response.body.success).toBe(false);
    });

    // 7. Reject invalid priority
    test('should reject a ticket with an invalid priority', async () => {
        const response = await request(app)
            .post('/api/ticket')
            .send({
                title: 'Invalid priority ticket',
                description: 'Testing invalid priority',
                priority: 'urgent'
            });

        expect(response.statusCode).toBe(400);
        expect(response.body.success).toBe(false);
    });

    // 8. Reject malformed JSON
    test('should reject malformed JSON', async () => {
        const response = await request(app)
            .post('/api/ticket')
            .set('Content-Type', 'application/json')
            .send('{"title":');

        expect(response.statusCode).toBe(400);
        expect(response.body.success).toBe(false);
        expect(response.body.message).toBe('Malformed JSON request body');
    });

});
