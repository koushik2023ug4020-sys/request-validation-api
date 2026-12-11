
const express = require('express');
const router = express.Router();

const validateTicket = require('../middleware/validateTicket');
const ticketRepository = require('../repositories/ticketRepository');

router.post('/', validateTicket, (req, res) => {
    const ticket = ticketRepository.createTicket(req.body);

    res.status(201).json({
        success: true,
        message: 'Ticket created successfully',
        data: ticket
    });
});

router.get('/', (req, res) => {
    const tickets = ticketRepository.getAllTickets();

    res.status(200).json({
        success: true,
        data: tickets
    });
});

router.delete('/:id', (req, res) => {
    const id = Number(req.params.id);

    if (!Number.isSafeInteger(id) || id < 1) {
        return res.status(400).json({
            success: false,
            message: 'Ticket id must be a positive integer'
        });
    }

    const deletedTicket = ticketRepository.deleteTicket(id);

    if (!deletedTicket) {
        return res.status(404).json({
            success: false,
            message: 'Ticket not found'
        });
    }

    res.status(200).json({
        success: true,
        message: 'Ticket deleted successfully',
        data: deletedTicket
    });
});


router.put('/:id', validateTicket, (req, res) => {
    const id = req.params.id;

    const updatedTicket = ticketRepository.updateTicket(id, req.body);

    if (!updatedTicket) {
        return res.status(404).json({
            success: false,
            message: 'Ticket not found'
        });
    }

    res.status(200).json({
        success: true,
        message: 'Ticket updated successfully',
        data: updatedTicket
    });
});


module.exports = router;
